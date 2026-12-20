"""Regjeneron docs/erd.png nga një diagram i thjeshtë Pillow."""
from PIL import Image, ImageDraw, ImageFont

WIDTH, HEIGHT = 1600, 1250
image = Image.new("RGB", (WIDTH, HEIGHT), "#f4f7fb")
draw = ImageDraw.Draw(image)
regular = "C:/Windows/Fonts/arial.ttf"
bold = "C:/Windows/Fonts/arialbd.ttf"
title = ImageFont.truetype(bold, 34)
heading = ImageFont.truetype(bold, 24)
body = ImageFont.truetype(regular, 17)
small = ImageFont.truetype(regular, 17)
draw.text((WIDTH // 2, 38), "ERD – Rezervimi i Sallave të Shkollës", font=title,
          fill="#18263d", anchor="ma")


def relationship(points, label, label_position):
    draw.line(points, fill="#4169e1", width=5, joint="curve")
    draw.text(label_position, label, font=small, fill="#18263d", anchor="mm",
              stroke_width=5, stroke_fill="#f4f7fb")


def entity(x, y, width, height, name, fields):
    draw.rounded_rectangle((x, y, x + width, y + height), radius=20,
                           fill="white", outline="#18263d", width=3)
    draw.rounded_rectangle((x, y, x + width, y + 55), radius=18, fill="#dce7f7")
    draw.rectangle((x, y + 35, x + width, y + 55), fill="#dce7f7")
    draw.text((x + 20, y + 27), name, font=heading, fill="#18263d", anchor="lm")
    for index, field in enumerate(fields):
        draw.text((x + 20, y + 78 + index * 36), field, font=body, fill="#25344c")


# Salla ka shumë rezervime dhe shumë pajisje. Përdoruesi ka shumë rezervime.
relationship([(450, 300), (530, 300), (530, 560), (700, 560), (700, 650)],
             "1 : N", (530, 440))
relationship([(830, 480), (830, 650)], "1 : N", (830, 565))
relationship([(270, 480), (270, 1070), (620, 1070)], "1 : N", (270, 700))
relationship([(1340, 480), (1100, 480), (1100, 1070), (980, 1070)], "1 : N", (1100, 700))

entity(90, 160, 360, 320, "SALLA", [
    "PK  id INT", "emri VARCHAR(50)  NOT NULL UNIQUE", "kapaciteti INT  CHECK > 0"])
entity(650, 160, 360, 320, "PERDORUES", [
    "PK  id INT", "emri VARCHAR(60)  NOT NULL", "roli VARCHAR(20)  DEFAULT Mesues",
    "email VARCHAR(100)  UNIQUE"])
entity(1160, 160, 360, 320, "PAJISJE", [
    "PK  id INT", "emri VARCHAR(60)  NOT NULL UNIQUE"])
entity(620, 650, 360, 360, "REZERVIM", [
    "PK  id INT", "FK  salla_id INT", "FK  perdorues_id INT", "data DATE  NOT NULL",
    "ora_fillimi TIME  NOT NULL", "ora_mbarimi TIME  NOT NULL",
    "statusi VARCHAR(20)  DEFAULT", "Ne pritje"])
entity(620, 1030, 360, 145, "SALLA_PAJISJE", [
    "PK/FK  salla_id INT  +  pajisje_id INT"])
draw.text((WIDTH // 2, 1215), "SALLA dhe PAJISJE lidhen N : M me tabelën ndërmjetëse.",
          font=small, fill="#46566f", anchor="mm")
image.save("docs/erd.png", optimize=True)
