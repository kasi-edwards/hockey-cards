import requests
from bs4 import BeautifulSoup
import csv
import urllib.parse
import json
import os

def scrape_hockeydb_roster(team_code, season_suffix):
    url = f"https://www.hockeydb.com/ihdb/stats/leagues/seasons/teams/{team_code}{season_suffix}.html"
    headers = {
        "User-Agent": "Mozilla/5.0"
    }
    response = requests.get(url, headers=headers)
    response.raise_for_status()
    soup = BeautifulSoup(response.text, "html.parser")

    players = []
    table = soup.find("table")
    if not table:
        return players

    for a in table.find_all("a", href=True):
        name = a.get_text(strip=True)
        if name and not name.isupper():
            players.append(name)

    return players

def load_known_pids(filename="tcdb_pids.csv"):
    pid_map = {}
    try:
        with open(filename, newline='', encoding='utf-8') as f:
            reader = csv.DictReader(f)
            for row in reader:
                pid_map[row["name"].strip()] = row["pid"].strip()
    except FileNotFoundError:
        print(f"⚠️ PID file not found: {filename}. Links will fall back to search.")
    return pid_map

def generate_tcdb_link(player_name, pid_map):
    pid = pid_map.get(player_name)
    slug = urllib.parse.quote(player_name.replace(" ", "-"))
    if pid:
        return f"https://www.tcdb.com/Person.cfm/pid/{pid}/{slug}"
    else:
        # fallback to search (may default to baseball)
        return f"https://www.tcdb.com/Search.cfm?q={slug}&s=People"

def save_csv(data, filename="players.csv"):
    with open(filename, "w", newline='', encoding="utf-8") as f:
        writer = csv.DictWriter(f, fieldnames=["name", "season", "team", "tcdb_link"])
        writer.writeheader()
        for item in data:
            writer.writerow(item)
    print(f"✅ Saved {len(data)} records to {filename}")

def save_js(data, filename="players.js"):
    with open(filename, "w", encoding="utf-8") as f:
        f.write("const players = ")
        json.dump(data, f, indent=2)
        f.write(";\n")
    print(f"✅ Saved JS data to {filename}")

if __name__ == "__main__":
    os.makedirs("redwings", exist_ok=True)

    team_code = "000034"  # Detroit Red Wings
    team_name = "Detroit Red Wings"
    all_data = []

    pid_map = load_known_pids("redwings/tcdb_pids.csv")

    for year in range(1990, 2011):
        print(f"Scraping {year-1}-{year} season...")
        season_suffix = str(year)
        players = scrape_hockeydb_roster(team_code, season_suffix)
        for player in players:
            all_data.append({
                "name": player,
                "season": f"{year-1}-{year}",
                "team": team_name,
                "tcdb_link": generate_tcdb_link(player, pid_map)
            })

    save_csv(all_data, "redwings/players.csv")
    save_js(all_data, "redwings/players.js")
