# Average life expectancy in poorer and richer countries.
# The data are made up, for practice only.
import csv

with open("data/countries.csv") as f:
    rows = list(csv.DictReader(f))

groups = {"poorer": [], "richer": []}
for row in rows:
    group = "richer" if float(row["income"]) >= 10000 else "poorer"
    groups[group].append(float(row["life"]))

with open("table1.csv", "w") as f:
    f.write("group,countries,life\n")
    for name, values in groups.items():
        f.write(f"{name},{len(values)},{sum(values) / len(values):.1f}\n")
