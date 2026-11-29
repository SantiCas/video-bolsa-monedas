import asyncio
import json
import os
import re
import subprocess
import edge_tts

VOICE = "es-ES-AlvaroNeural"
RATE = "+14%"
PITCH = "-2Hz"

SCRIPT = (
    "Si una persona te da una bolsa de monedas, y tú le dejas las llaves de tu casa, ya tienes una venta. "
    "Pero las llaves no bastan, puedes tener una copia guardada; para eso se firma un título de propiedad. "
    "Pero tú no sabes si el dinero es real, ni el comprador sabe si el título es original; necesitas a alguien que certifique la veracidad de la operación: ese es el trabajo del Notario. "
    "Pero tampoco sabes si el origen de ese dinero es lícito; para eso haces una Prevención del Blanqueo de Capitales. "
    "Además, no sabes cuánto pedir por tu casa; recopilas a cuánto se venden otras casas cerca de la tuya, haces una valoración de mercado, y ese es el trabajo de tu Valorador. "
    "Pero consigues pocos compradores, y los pocos que llegan ofrecen mucho menos de lo que esperabas; necesitas que tu casa destaque desde el primer segundo: ese es el trabajo de tu Fotógrafo. "
    "Publicas destacados en portales, lanzas campañas y pones un cartel llamativo; eso es un plan de marketing, y ese es el trabajo de tu Especialista en Marketing. "
    "Pero justo antes de firmar, el comprador se arrepiente; perdimos tres meses y paramos toda la campaña. Para evitarlo se firma un contrato con plazos, obligaciones y penalizaciones claras: el contrato de Arras. "
    "Pero empiezan las dudas: ¿depósito de cinco por ciento o diez por ciento? ¿Entrego la Nota Simple? ¿Qué hacemos con las derramas, el IBI, la Plusvalía o el IIVTNU? Para eso haces un estudio de títulos, y ese es el trabajo de tu Abogado. "
    "Los clientes que llegan quieren negociar tu precio; buscas argumentos, métricas y opciones para defenderlo y cerrar en tus condiciones: ese es el trabajo de tu Negociador o Closer. "
    "Valorador, Fotógrafo, Especialista en Marketing, Abogado, Negociador... entre tanta gente podrías montar un partido de fútbol. "
    "Y tu teléfono no para de sonar; de tanto hablar con tu equipo no te da tiempo de atender compradores, ni de prestarle atención a tu trabajo, tu familia o tu vida. "
    "Ese es el trabajo de tu Asesor Inmobiliario: hacer todo por ti, para que no te preocupes más que por ir a firmar el día de la notaría."
)

OUT_AUDIO = os.path.join(os.path.dirname(__file__), "..", "public", "audio", "voiceover.mp3")
OUT_MANIFEST = os.path.join(os.path.dirname(__file__), "..", "src", "audioManifest.json")


def get_duration_sec(mp3_path: str) -> float:
    out = subprocess.check_output(["afinfo", mp3_path], text=True)
    m = re.search(r"estimated duration:\s*([0-9.]+)\s*sec", out)
    if not m:
        raise RuntimeError(f"Could not parse duration: {out}")
    return float(m.group(1))


async def main():
    os.makedirs(os.path.dirname(OUT_AUDIO), exist_ok=True)
    communicate = edge_tts.Communicate(
        SCRIPT,
        VOICE,
        rate=RATE,
        pitch=PITCH,
        boundary="WordBoundary",
    )

    words = []
    with open(OUT_AUDIO, "wb") as audio_file:
        async for chunk in communicate.stream():
            if chunk["type"] == "audio":
                audio_file.write(chunk["data"])
            elif chunk["type"] == "WordBoundary":
                start_sec = chunk["offset"] / 10_000_000
                dur_sec = chunk["duration"] / 10_000_000
                words.append(
                    {
                        "text": chunk["text"],
                        "startSec": round(start_sec, 3),
                        "endSec": round(start_sec + dur_sec, 3),
                    }
                )

    dur = get_duration_sec(OUT_AUDIO)
    fps = 30
    total_frames = int(round((dur + 1.0) * fps))

    with open(OUT_MANIFEST, "w", encoding="utf-8") as f:
        json.dump(
            {
                "fps": fps,
                "durationSec": round(dur, 3),
                "totalFrames": total_frames,
                "audioFile": "audio/voiceover.mp3",
                "words": words,
            },
            f,
            indent=2,
            ensure_ascii=False,
        )

    print(f"Generated continuous voiceover: {dur:.2f}s ({total_frames} frames), {len(words)} words")


if __name__ == "__main__":
    asyncio.run(main())
