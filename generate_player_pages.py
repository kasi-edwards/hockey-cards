import os
import csv

def generate_player_html(player_name, tcdb_link, output_path, filename):
    template = """<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>{name} - H³ Hockey Hunks and Heroes</title>
  <style>
    body {{
      font-family: Arial, sans-serif;
      background-color: #ffffff;
      color: #102445;
      margin: 40px;
    }}
    h1 {{
      color: #c8102e;
    }}
    .tcdb-link {{
      margin: 10px 0;
    }}
    .section {{
      margin-top: 30px;
    }}
    .images img {{
      max-width: 150px;
      margin: 10px;
      border: 1px solid #ccc;
    }}
    .cards, .prices {{
      padding: 10px;
      background-color: #f7f7f7;
      border: 1px solid #ddd;
    }}
  </style>
</head>
<body>

  <header style="display: flex; align-items: center; border-bottom: 2px solid #ccc; padding-bottom: 10px; margin-bottom: 30px;">
    <a href="../../index.html">
      <img src="../../assets/redwings_logo.png" alt="Red Wings Logo" style="height: 60px; margin-right: 20px;">
    </a>
    <h1 style="margin: 0; font-size: 32px; color: #c8102e;">H³ Hockey Hunks and Heroes</h1>
  </header>

  <h2>{name}</h2>

  <div class="tcdb-link">
    <strong>TCDB Profile:</strong>
    <a href="{tcdb_link}" target="_blank">{tcdb_link}</a>
  </div>

  <div class="section images">
    <h2>Card Images</h2>
    <!-- Put images in /redwings/roster/{name}/images/ -->
  </div>

  <div class="section cards">
    <h2>Cards in Collection</h2>
    <ul>
      <!-- Add card list here -->
    </ul>
  </div>

  <div class="section prices">
    <h2>Card Prices</h2>
    <ul>
      <!-- Add card prices here -->
    </ul>
  </div>

  <div style="margin-top: 40px; display: flex; align-items: center;">
    <img src="../../assets/redwings_logo.png" alt="Red Wings Logo" style="height: 40px; margin-right: 10px;">
    <a href="../../index.html" style="color: #c8102e; text-decoration: none; font-size: 18px;">← Back to All Players</a>
  </div>

</body>
</html>"""


    content = template.format(name=player_name, tcdb_link=tcdb_link)
    os.makedirs(output_path, exist_ok=True)

    file_path = os.path.join(output_path, f"{filename}.html")
    with open(file_path, "w", encoding="utf-8") as f:
        f.write(content)

    print(f"✅ Created {file_path}")

def main():
    with open("redwings/players.csv", newline='', encoding="utf-8") as f:
        reader = csv.DictReader(f)
        seen = set()
        for row in reader:
            raw_name = row["name"].strip()
            safe_name = raw_name.replace(" ", "_")

            if safe_name in seen:
                continue
            seen.add(safe_name)

            output_dir = os.path.join("redwings", "roster", safe_name)
            generate_player_html(raw_name, row["tcdb_link"], output_dir, safe_name)

if __name__ == "__main__":
    main()
