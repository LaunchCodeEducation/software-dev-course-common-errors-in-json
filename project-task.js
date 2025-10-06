/*
===========================================
🏨 JSON Syntax Debugging: Hotel Booking Data
— Corrections & Explanations
===========================================

1) Missing comma after "checkInDate"
   • Problem: JSON requires commas between key–value pairs.
   • Fix: Added a comma after "2024-05-15".

2) Unquoted key: name
   • Problem: In JSON, all object keys MUST be double-quoted strings.
   • Fix: Changed  name: "Alice Johnson"  →  "name": "Alice Johnson"

3) Invalid value: undefined
   • Problem: JSON does NOT support `undefined` (valid types: string, number, boolean, object, array, null).
   • Fix: Replaced  "age": undefined  →  "age": null
   • Note: If you know Bob’s real age, replace null with a number.

4) Trailing comma in array
   • Problem: Trailing commas are invalid in JSON arrays/objects.
   • Fix: Removed the comma after "Parking" in amenities.

(Non-syntax note)
• "bob.smith@example" is a valid JSON string, but *may* be an invalid email format.
  It’s NOT a JSON error, so left as-is. You can correct for data quality later.
*/

const correctedBookingJSON = `
{
  "hotelName": "Grand City Hotel",
  "checkInDate": "2024-05-15",
  "checkOutDate": "2024-05-20",
  "guests": [
    {
      "name": "Alice Johnson",
      "age": 30,
      "email": "alice.johnson@example.com"
    },
    {
      "name": "Bob Smith",
      "age": null,
      "email": "bob.smith@example"
    }
  ],
  "roomDetails": {
    "type": "Suite",
    "pricePerNight": 200,
    "amenities": ["WiFi", "Breakfast", "Parking"]
  }
}
`;

// Quick local validation 
try {
  JSON.parse(correctedBookingJSON);
  console.log("JSON parses successfully. Ready to validate in JSONLint/CodeBeautify.");
} catch (err) {
  console.error("JSON parse failed:", err.message);
}
