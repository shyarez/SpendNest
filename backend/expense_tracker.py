"""
Personal Expense Tracker
========================
A command-line application to manage and analyse daily expenses.
Features: Add, View All, Category Summary, Monthly Report, Delete.
"""
from flask import Flask, jsonify, request
from flask_cors import CORS
app = Flask(__name__)
CORS(app)
import json
import os
from datetime import datetime
from collections import defaultdict

DATA_FILE = os.path.join(os.path.dirname(__file__), "expenses.json")

# data helpers

def load_expenses():
    if os.path.exists(DATA_FILE):
        with open(DATA_FILE, "r") as f:
            return json.load(f)
    return []

def save_expenses(expenses):
    with open(DATA_FILE, "w") as f:
        json.dump(expenses, f, indent=2)

def next_id(expenses):
    return max((e["id"] for e in expenses), default=0) + 1

# validation helpers

def valid_date(date_str):
    try:
        datetime.strptime(date_str, "%Y-%m-%d")
        return True
    except:
        return False

def valid_month(month_str):
    try:
        datetime.strptime(month_str, "%Y-%m")
        return True
    except:
        return False

# core operations

def add_expense(expenses, date, category, description, amount):
    entry = {
        "id": next_id(expenses),
        "date": date,
        "category": category.title(),
        "description": description.capitalize(),
        "amount": round(float(amount), 2)
    }
    expenses.append(entry)
    save_expenses(expenses)
    return entry

def delete_expense(expenses, expense_id):
    original_len = len(expenses)
    expenses[:] = [e for e in expenses if e["id"] != expense_id]
    if len(expenses) < original_len:
        save_expenses(expenses)
        return True
    return False

def view_all(expenses):
    if not expenses:
        return "  No expenses recorded yet."
    lines = []
    lines.append(f"  {'ID':<5} {'Date':<12} {'Category':<14} {'Description':<22} {'Amount':>10}")
    lines.append("  " + "-" * 67)
    total = 0
    for e in sorted(expenses, key=lambda x: x["date"], reverse=True):
        lines.append(
            f"  {e['id']:<5} {e['date']:<12} {e['category']:<14} "
            f"{e['description']:<22} Rs.{e['amount']:>8.2f}"
        )
        total += e["amount"]
    lines.append("  " + "-" * 67)
    lines.append(f"  {'TOTAL':<53} Rs.{total:>8.2f}")
    return "\n".join(lines)

def category_summary(expenses):
    totals = defaultdict(float)
    for e in expenses:
        totals[e["category"]] += e["amount"]
    if not totals:
        return "  No data available."
    lines = []
    lines.append(f"  {'Category':<20} {'Total Spent':>12}")
    lines.append("  " + "-" * 34)
    for cat, amt in sorted(totals.items(), key=lambda x: -x[1]):
        lines.append(f"  {cat:<20} Rs.{amt:>9.2f}")
    grand = sum(totals.values())
    lines.append("  " + "-" * 34)
    lines.append(f"  {'GRAND TOTAL':<20} Rs.{grand:>9.2f}")
    return "\n".join(lines)

def monthly_report(expenses, month_str):
    filtered = [e for e in expenses if e["date"].startswith(month_str)]
    if not filtered:
        return f"  No expenses found for {month_str}."
    return view_all(filtered)

# CLI menu

def print_menu():
    print("\n" + "=" * 50)
    print("       PERSONAL EXPENSE TRACKER")
    print("=" * 50)
    print("  1. Add Expense")
    print("  2. View All Expenses")
    print("  3. Category Summary")
    print("  4. Monthly Report")
    print("  5. Delete Expense")
    print("  6. Exit")
    print("=" * 50)

def main():
    expenses = load_expenses()
    print("\n  Welcome to Personal Expense Tracker!")

    while True:
        print_menu()
        choice = input("  Enter choice (1-6): ").strip()

        if choice == "1":
            while True:
                date = input("  Date (YYYY-MM-DD): ").strip()
                if valid_date(date):
                    break
                print("  Invalid date format.")

            cat = input("  Category: ").strip()
            desc = input("  Description: ").strip()

            while True:
                amt = input("  Amount (Rs.): ").strip()
                try:
                    float(amt)
                    break
                except:
                    print("  Enter a valid number.")

            entry = add_expense(expenses, date, cat, desc, amt)
            print(f"\n  Expense added! ID: {entry['id']}")

        elif choice == "2":
            print("\n--- All Expenses ---")
            print(view_all(expenses))

        elif choice == "3":
            print("\n--- Category Summary ---")
            print(category_summary(expenses))

        elif choice == "4":
            while True:
                month = input("  Enter month (YYYY-MM): ").strip()
                if valid_month(month):
                    break
                print("  Invalid format.")
            print(monthly_report(expenses, month))

        elif choice == "5":
            try:
                eid = int(input("  Enter Expense ID to delete: ").strip())
            except:
                print("  Invalid ID.")
                continue

            if delete_expense(expenses, eid):
                print(f"  Expense {eid} deleted.")
            else:
                print(f"  No expense with ID {eid}.")

        elif choice == "6":
            print("\n  Goodbye! Stay on budget!\n")
            break

        else:
            print("  Invalid choice.")

# ─── API ROUTES ───

@app.route("/expenses", methods=["GET"])
def get_expenses_api():
    return jsonify(load_expenses())


@app.route("/expenses", methods=["POST"])
def add_expense_api():
    data = request.json
    print("RECEIVED:", data)

    expenses = load_expenses()
    entry = add_expense(
        expenses,
        data["date"],
        data["category"],
        data["description"],
        data["amount"]
    )
    return jsonify(entry)


@app.route("/expenses/<int:eid>", methods=["DELETE"])
def delete_expense_api(eid):
    expenses = load_expenses()
    success = delete_expense(expenses, eid)
    return jsonify({"success": success})

# if __name__ == "__main__":
#     main()
if __name__ == "__main__":
    app.run(host="0.0.0.0", port=10000)