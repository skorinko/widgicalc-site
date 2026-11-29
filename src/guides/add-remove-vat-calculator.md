---
title: "How to Add or Remove VAT on a Calculator (+Tax and −Tax Keys)"
h1: Add or remove VAT with a calculator
short: Add or remove VAT
order: 5
description: "Add VAT by multiplying by 1 + the rate, remove it by dividing. Why 120 − 20% isn't 100, the formulas, and WidgiCalc's +Tax and −Tax keys on Mac."
layout: article.njk
updated: 2026-11-29
faqItems:
  - ["How do I add 20% VAT to a price?", "Multiply by 1.2. 100 × 1.2 = 120. With WidgiCalc's tax keys set to 20%, type 100 and press +Tax."]
  - ["How do I remove 20% VAT from a price?", "Divide by 1.2. 120 ÷ 1.2 = 100. Subtracting 20% gives 96, which is wrong. With WidgiCalc's tax keys, type 120 and press −Tax."]
  - ["Can I set my own tax rate?", "Yes. In WidgiCalc, open Settings › Keys, turn on Tax keys and enter the rate, from 0% to 100%. The default is 20%."]
  - ["Are the tax keys free?", "They're part of the one-time unlock and free for the first 14 days. Without them, the formulas on this page work with the free keys."]
---
<p class="answer">To add VAT, multiply the net price by 1 plus the rate: for 20% VAT, 100 × 1.2 = 120. To remove VAT from a gross price, divide by the same number: 120 ÷ 1.2 = 100. Don't subtract the percentage: 120 − 20% gives 96, not 100. In WidgiCalc, the <strong>+Tax</strong> and <strong>−Tax</strong> keys do the multiplying and dividing for you at a rate you set.</p>

## The formulas

<div class="table">

| To get | Formula | Example at 20% |
|---|---|---|
| Price with VAT | net × (1 + rate) | 100 × 1.2 = 120 |
| Price without VAT | gross ÷ (1 + rate) | 120 ÷ 1.2 = 100 |
| The VAT in a gross price | gross − gross ÷ (1 + rate) | 120 − 100 = 20 |

</div>

The rate is written as a decimal: 20% is 0.2, 7.5% is 0.075, so 1 + rate is 1.2 or 1.075.

## Why subtracting the percentage is wrong

VAT is a percent of the **net** price, not of the gross price. 20% of 100 is 20, so the gross price is 120. Taking 20% of 120 is 24, which is more than the VAT that was added, so 120 − 20% = 96 undershoots. Dividing by 1.2 undoes the multiplication exactly.

## With WidgiCalc's tax keys

1. In WidgiCalc, open **Settings › Keys** and turn on **Tax keys (+Tax, −Tax)**.
2. Enter your **Tax rate**, from 0% to 100%. The default is 20%; use 19 for Germany, 21 for Spain or the Netherlands, 7.5 for a 7.5% sales tax.
3. In the WidgiCalc window, type a price and press **+Tax** to add the tax, or **−Tax** to remove it.

With a 20% rate:

- 100 **+Tax** shows 120. The line above the result shows 100×1.2.
- 120 **−Tax** shows 100.
- 50 + 50 **+Tax** shows 120: the tax applies to the total so far.
- Press **=** after +Tax to apply it again: 100 +Tax = shows 144.

The tax keys appear above the keypad in the WidgiCalc window; the widget keeps the basic keypad. They're part of the [one-time unlock](/buy/) and free for the first 14 days.

## Without tax keys

The free keys do it too. Add 20%: 100 + 20 % = 120 (see [how the percent key works](/guides/calculator-percent-key/)). Remove it: 120 ÷ 1.2 = 100.
