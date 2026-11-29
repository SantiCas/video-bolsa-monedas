import asyncio
import json
import os
import re
import subprocess
import edge_tts

VOICE = "es-ES-AlvaroNeural"
RATE = "+8%"
PITCH = "-2Hz"

SCENES = [
    {
        "id": "scene_01_gancho",
        "text": "Si una persona te da una bolsa de monedas, y tú le dejas las llaves de tu casa... ya tienes una venta.",
    },
    {
        "id": "scene_02_titulo_notario",
        "text": "Pero las llaves no bastan, puedes tener una copia guardada. Para eso se firma un título de propiedad. Pero tú no sabes si el dinero es real, ni el comprador sabe si el título es original. Necesitas a alguien que certifique la veracidad de la operación. Ese, es el trabajo del Notario.",
    },
    {
        "id": "scene_03_blanqueo",
        "text": "Pero tampoco sabes si el origen de ese dinero es lícito. Para eso haces una Prevención del Blanqueo de Capitales.",
    },
    {
        "id": "scene_04_valorador",
        "text": "Además, no sabes realmente cuánto pedirle a tu comprador. Para eso recopilas información de a cuánto se están vendiendo otras casas cerca de la tuya. Eso es una valoración de mercado. Y ese, es el trabajo de tu Valorador.",
    },
    {
        "id": "scene_05_fotografo",
        "text": "Pero consigues muy pocos compradores. Y los pocos que llegan, ofrecen mucho menos de lo que estabas esperando. Necesitas que tu casa destaque desde el primer segundo. Ese, es el trabajo de tu Fotógrafo.",
    },
    {
        "id": "scene_06_marketing",
        "text": "Publicas anuncios destacados en muchos portales, lanzas campañas y hasta pones un cartel llamativo. Eso es un plan de marketing. Y ese, es el trabajo de tu Especialista en Marketing.",
    },
    {
        "id": "scene_07_arras_problema",
        "text": "Pero justo antes de firmar, el comprador se arrepiente. Perdimos tres meses con esta persona, y paramos toda la campaña y los anuncios. Para evitar eso se firma un contrato con plazos, obligaciones y penalizaciones claras. Ese es el contrato de Arras.",
    },
    {
        "id": "scene_08_abogado",
        "text": "Pero empiezan las dudas: ¿Depósito de cinco por ciento o diez por ciento? ¿Entrego la Nota Simple? ¿Qué hacemos con las derramas, el IBI, la Plusvalía o el IIVTNU? ¿Cómo sé si tengo todo en orden para vender? Para eso haces un estudio de títulos y revisas cada documento. Y ese, es el trabajo de tu Abogado.",
    },
    {
        "id": "scene_09_negociador",
        "text": "Los clientes que llegan quieren negociar tu precio. Así que buscas argumentos, métricas y opciones para defenderlo y cerrar el trato en las condiciones que a ti más te interesen. Ese, es el trabajo de tu Negociador o Closer.",
    },
    {
        "id": "scene_10_cancha",
        "text": "Valorador, Fotógrafo, Especialista en Marketing, Abogado, Negociador... Entre tanta gente podrías montar un partido de fútbol.",
    },
    {
        "id": "scene_11_caos",
        "text": "Y tu teléfono no para de sonar. De tanto hablar con tu equipo, no te da tiempo de atender a los compradores, y mucho menos de prestarle atención a tu trabajo, tu familia o tu vida.",
    },
    {
        "id": "scene_12_asesor_fusion",
        "text": "Ese, es el trabajo de tu Asesor Inmobiliario. Hacer todo por ti, para que no te preocupes más que por ir a firmar el día de la notaría.",
    },
]

OUT_DIR = os.path.join(os.path.dirname(__file__), "..", "public", "audio")
os.makedirs(OUT_DIR, exist_ok=True)


def get_duration_sec(mp3_path: str) -> float:
    out = subprocess.check_output(["afinfo", mp3_path], text=True)
    m = re.search(r"estimated duration:\s*([0-9.]+)\s*sec", out)
    if not m:
        raise RuntimeError(f"Could not parse duration for {mp3_path}:\n{out}")
    return float(m.group(1))


async def main():
    manifest = []
    fps = 30
    current_frame = 0
    pad_frames = 8  # ~0.27s breathing room between scenes

    for scene in SCENES:
        out_path = os.path.join(OUT_DIR, f"{scene['id']}.mp3")
        communicate = edge_tts.Communicate(
            scene["text"],
            VOICE,
            rate=RATE,
            pitch=PITCH,
        )
        await communicate.save(out_path)
        dur = get_duration_sec(out_path)
        audio_frames = int(round(dur * fps))
        total_frames = audio_frames + pad_frames
        # Add extra hold on final scene
        if scene["id"] == "scene_12_asesor_fusion":
            total_frames += 35

        manifest.append(
            {
                "id": scene["id"],
                "file": f"audio/{scene['id']}.mp3",
                "durationSec": round(dur, 3),
                "fromFrame": current_frame,
                "durationInFrames": total_frames,
            }
        )
        current_frame += total_frames
        print(f"{scene['id']}: {dur:.2f}s ({total_frames} frames)")

    manifest_path = os.path.join(os.path.dirname(__file__), "..", "src", "audioManifest.json")
    os.makedirs(os.path.dirname(manifest_path), exist_ok=True)
    with open(manifest_path, "w", encoding="utf-8") as f:
        json.dump(
            {"fps": fps, "totalFrames": current_frame, "scenes": manifest},
            f,
            indent=2,
            ensure_ascii=False,
        )
    print(f"Total duration: {current_frame / fps:.2f}s ({current_frame} frames)")


if __name__ == "__main__":
    asyncio.run(main())
