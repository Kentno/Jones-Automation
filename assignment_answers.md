# Payment Screen QA

## A — Payment Screen Problems

### Security

- CVV missing — required by most vendors to validate the CC.
- No displayed certificates for data security, typically a lock or PCI/SOC icon.
- Transaction currency is not specified.

### Usability

- It's 2026 — if I have to select a year from a dropdown I'm taking my business elsewhere. Make expiration a pair of validated number-input fields.
- "MI" instead of "Middle Name" requires the user to think; should be changed to the full text.
- MI box is tiny — either make it the same size as the others or turn it into a clickable **+** sign that whooshes into a text field.
- The company is said to be "global" but does not have a country field.
- Adding a country field will require a slew of validations and dynamic behaviors for city and state/province. I won't go into this here, but can happily expand on the topic.
- **Continue** should be grayed out until all required fields are filled and validated. If the page is static and requires validations to run async, then at least keep it grayed until a value is in each field.

### Performance

*(Quite hard to analyze on just an image of a form — listed below as things to take note of when developing the behavior.)*

- Batch validation on fields like postal code and city, either on submission of the form or with a debounce, to avoid checking incomplete inputs. Example: `a -> ak -> akk -> akko`
- Changing card type should re-validate the card number (if one exists) against the newly selected vendor.
- Validate expired cards on input of both expiration fields.

## B — Test Cases

- "Always test the happy path" — Sun Tzu

- **Swap to invalid CC number**
  1. Input a valid Visa number that is also an **in**valid MasterCard number.
  2. Change the card type field to MasterCard.
  3. Fill in the rest of the form and submit.
  4. Expect an invalid CC number error.

- **Duplicate transaction via double-clicking Continue**
  1. Fill in the form with valid data.
  2. Double-click the Continue button.
  3. Expect the button's onClick to change the button to disabled.

## C — Most Severe Bug Solution

- The missing CVV is a critical component of a payment screen. Other than noting its absence there isn't much to say, so we will address another bug.
- Add a country field for the card holder. State and city should be disabled until a country is selected, and changing the country should clear the city and state fields — no stale "Alabama, Tel Aviv" combos allowed.

## Noted Issue In Playwright Test Webpage

- Clicking on either the blank text input area or on the field label whooshs the label to the left and selecting the text area for edditing. This is expected.
- Clicking near the right edge of the label(mouse over and the cursor changes from "click" to "input text") will cause the whoosh to initiate and immedietly terminate. In essence a "flicker". Clearly not expected behavior.