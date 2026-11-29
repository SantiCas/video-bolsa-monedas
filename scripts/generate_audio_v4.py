import asyncio
import json
import os
import re
import subprocess
import edge_tts

# Next-gen Multilingual conversational voice with clean Hispanic phonetics & natural prosody
VOICE = "it-IT-GiuseppeMultilingualNeural"
RATE = "+35%"

# Natural conversational punctuation (no robotic semicolons/colons, natural micro-pauses)
SCRIPT = (
    "Si una persona te da una bolsa de monedas y tú le dejas las llaves de tu casa, ¡ya tienes una venta! "
    "Pero las llaves no bastan, puedes tener una copia guardada, y para eso se firma un título de propiedad. "
    "Pero tú no sabes si el dinero es real, ni el comprador sabe si el título es original. Necesitas a alguien que certifique la veracidad de la operación, y ese es el trabajo del Notario. "
    "Pero tampoco sabes si el origen de ese dinero es lícito. Para eso haces una Prevención del Blanqueo de Capitales. "
    "Además, no sabes cuánto pedir por tu casa, así que recopilas a cuánto se venden otras casas cerca de la tuya, haces una valoración de mercado, y ese es el trabajo de tu Valorador. "
    "Pero consigues pocos compradores, y los pocos que llegan ofrecen mucho menos de lo que esperabas. Necesitas que tu casa destaque desde el primer segundo, y ese es el trabajo de tu Fotógrafo. "
    "Publicas destacados en portales, lanzas campañas y pones un cartel llamativo. Eso es un plan de marketing, y ese es el trabajo de tu Especialista en Marketing. "
    "Pero justo antes de firmar, el comprador se arrepiente. Perdimos tres meses y paramos toda la campaña. Para evitarlo se firma un contrato con plazos, obligaciones y penalizaciones claras, el contrato de Arras. "
    "Pero empiezan las dudas. ¿Depósito de cinco por ciento o diez por ciento? ¿Entrego la Nota Simple? ¿Qué hacemos con las derramas, el IBI, la Plusvalía o el í, í, uve, te, ene, u? Para eso haces un estudio de títulos, y ese es el trabajo de tu Abogado. "
    "Los clientes que llegan quieren negociar tu precio, así que buscas argumentos, métricas y opciones para defenderlo y cerrar en tus condiciones. Ese es el trabajo de tu Negociador o Clóser. "
    "Valorador, Fotógrafo, Especialista en Marketing, Abogado, Negociador... entre tanta gente podrías montar un partido de fútbol. "
    "Y tu teléfono no para de sonar. De tanto hablar con tu equipo no te da tiempo de atender a los compradores, ni de prestarle atención a tu trabajo, tu familia o tu vida. "
    "Ese es el trabajo de tu Asesor Inmobiliario. Hacer todo por ti, para que no te preocupes más que por ir a firmar el día de la notaría."
)

OUT_AUDIO = os.path.join(os.path.dirname(__file__), "..", "public", "audio", "voiceover_v4.mp3")
OUT_MANIFEST = os.path.join(os.path.dirname(__file__), "..", "src", "audioManifestV4.json")


def get_duration_sec(mp3_path: str) -> float:
    out = subprocess.check_output(["afinfo", mp3_path], text=True)
    m = re.search(r"estimated duration:\s*([0-9.]+)\s*sec", out)
    if not m:
        raise RuntimeError(f"Could not parse duration: {out}")
    return float(m.group(1))


def normalize_display_words(raw_words):
    """Merge phonetic spelling i-i-uve-te-ene-u -> IIVTNU and Clóser -> Closer for captions."""
    cleaned = []
    i = 0
    while i < len(raw_words):
        w = raw_words[i]
        txt_low = w["text"].lower().strip(".,¿?¡!-")
        # Check if starting phonetic í, í, uve, te, ene, u sequence
        if txt_low in ("i", "í", "i-i-uve-te-ene-u"):
            if txt_low == "i-i-uve-te-ene-u":
                cleaned.append({**w, "text": "IIVTNU"})
                i += 1
                continue
            seq = [raw_words[j]["text"].lower().strip(".,¿?¡!-").replace("í", "i") for j in range(i, min(i + 6, len(raw_words)))]
            if seq[:6] == ["i", "i", "uve", "te", "ene", "u"]:
                cleaned.append(
                    {
                        "text": "IIVTNU",
                        "startSec": raw_words[i]["startSec"],
                        "endSec": raw_words[i + 5]["endSec"],
                    }
                )
                i += 6
                continue
        if txt_low == "clóser":
            cleaned.append({**w, "text": "Closer"})
            i += 1
            continue
        cleaned.append(w)
        i += 1
    return cleaned


async def main():
    os.makedirs(os.path.dirname(OUT_AUDIO), exist_ok=True)
    communicate = edge_tts.Communicate(
        SCRIPT,
        VOICE,
        rate=RATE,
        boundary="WordBoundary",
    )

    raw_words = []
    with open(OUT_AUDIO, "wb") as audio_file:
        async for chunk in communicate.stream():
            if chunk["type"] == "audio":
                audio_file.write(chunk["data"])
            elif chunk["type"] == "WordBoundary":
                start_sec = chunk["offset"] / 10_000_000
                dur_sec = chunk["duration"] / 10_000_000
                raw_words.append(
                    {
                        "text": chunk["text"],
                        "startSec": round(start_sec, 3),
                        "endSec": round(start_sec + dur_sec, 3),
                    }
                )

    words = normalize_display_words(raw_words)
    dur = get_duration_sec(OUT_AUDIO)
    fps = 30
    total_frames = int(round((dur + 1.8) * fps))

    with open(OUT_MANIFEST, "w", encoding="utf-8") as f:
        json.dump(
            {
                "fps": fps,
                "voice": VOICE,
                "rate": RATE,
                "durationSec": round(dur, 3),
                "totalFrames": total_frames,
                "audioFile": "audio/voiceover_v4.mp3",
                "words": words,
            },
            f,
            indent=2,
            ensure_ascii=False,
        )

    print(f"Generated v4 voiceover: {dur:.2f}s ({total_frames} frames), {len(words)} words (speedup vs 112.87s = {112.87/dur:.2f}x)")


if __name__ == "__main__":
    asyncio.run(main())
