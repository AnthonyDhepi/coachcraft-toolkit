# Calculator Notes

All calculations are estimates and should be interpreted in context with athlete history, behavior, and measured outcomes.

## 1) BMR Calculator

- Inputs: sex, age, height, weight, optional body fat %
- Formula:
  - Mifflin-St Jeor
  - Katch-McArdle if body fat % is provided
- Assumptions:
  - Resting metabolism is estimated from population equations.
  - Body fat % quality affects Katch-McArdle result.
- Output interpretation:
  - Baseline kcal/day before activity multiplier.
- References:
  - Mifflin MD et al. (1990)
  - Katch & McArdle texts

## 2) TDEE Calculator

- Inputs: BMR, activity preset
- Formula: `TDEE = BMR x activity factor`
- Assumptions:
  - Activity factors are broad coaching categories.
- Output interpretation:
  - Estimated maintenance intake target.
- References:
  - Common nutrition coaching conventions

## 3) Macro Calculator

- Inputs: calories, bodyweight, protein target, fat target mode
- Formula:
  - Protein kcal = g x 4
  - Fat kcal = g x 9
  - Carbs = remaining kcal / 4
- Assumptions:
  - Atwater factors used (4/9/4).
- Output interpretation:
  - Daily gram targets and calories per macro.
- References:
  - ISSN position stands and sports nutrition practice

## 4) One Rep Max (1RM)

- Inputs: lifted weight, reps
- Formula:
  - Epley
  - Brzycki
- Assumptions:
  - Best accuracy typically with lower rep sets.
- Output interpretation:
  - Estimated 1RM range and training percentage table.
- References:
  - Epley (1985), Brzycki (1993)

## 5) Powerlifting Score

- Inputs: bodyweight, total, sex
- Formula: DOTS coefficients
- Assumptions:
  - Standardized score for relative comparison.
- Output interpretation:
  - Higher score means stronger output relative to bodyweight.
- References:
  - OpenPowerlifting DOTS documentation

## 6) Target Heart Rate Zones

- Inputs: age, resting heart rate
- Formula:
  - Max HR = 220 - age
  - Karvonen HRR zones
- Assumptions:
  - Max HR formula is approximate.
- Output interpretation:
  - Zone 1-5 bpm ranges.
- References:
  - Karvonen et al. (1957), ACSM guidance

## 7) Body Fat from Calipers

- Inputs: age, sex, bodyweight, 3 skinfold sites
- Formula:
  - Jackson-Pollock 3-site density equation
  - Siri body-fat conversion
- Assumptions:
  - Technique consistency drives accuracy.
- Output interpretation:
  - Body fat %, lean mass, fat mass.
- References:
  - Jackson & Pollock; Siri equation

## 8) Sweat Rate and Hydration

- Inputs: pre/post session weight, duration, fluid intake, optional urine losses
- Formula:
  - Sweat loss = mass change + fluids + urine
  - Sweat rate = sweat loss / hours
- Assumptions:
  - Short-session mass change approximates fluid change.
- Output interpretation:
  - Sweat rate and suggested intake band.
- References:
  - ACSM hydration position stands

## 9) Target Body Weight

### Mode A: Target body fat

- Inputs: current weight, current BF%, target BF%
- Formula:
  - Lean mass = current weight x (1 - BF)
  - Target weight = lean mass / (1 - target BF)
- Assumptions:
  - Lean mass remains approximately stable.

### Mode B: Timeline projection

- Inputs: current weight, target weight, weekly rate
- Formula:
  - Weeks = absolute weight delta / weekly rate
- Assumptions:
  - Constant weekly rate over timeline.

- Output interpretation:
  - Required change and projected timeline.
- References:
  - Body composition coaching practice

## 10) Basic Coaching Utilities

### Plate Calculator

- Inputs: target load, bar weight, plate inventory
- Method: greedy load split per side
- Output interpretation:
  - Plate count per side and remaining unmatched load.

### Pace Converter

- Inputs: pace minutes/seconds and source unit
- Formula:
  - 1 mile = 1.609344 km
- Output interpretation:
  - min/km, min/mile, km/h, mph.
