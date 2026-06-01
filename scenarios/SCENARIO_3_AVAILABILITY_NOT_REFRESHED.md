# Scenario 3: Availability Not Refreshed After Cancellation

- Difficulty: Medium
- Estimated solving time: 20-30 min

## Task

After cancelling a booking, room availability still shows the room as unavailable. Find the root cause and fix the refresh logic.

## Goal

Make sure room availability stays correct after a booking is cancelled.

## What to keep in mind

- check how booking state and availability state are connected
- keep the fix easy to understand
- focus on user-visible correctness
