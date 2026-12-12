# workingrepo: learning sandbox

A place to learn coding by building small, useful things.

## Project 1: Incident Aging Dashboard

A one-page dashboard that shows open incidents by severity and age.
It uses **sample (fictional) data only**.

### How to run it

Download or clone the repo, then double-click `index.html`. It opens in your browser. Nothing to install.

### How it is built

| File         | Role                                   | Think of it as |
|--------------|----------------------------------------|----------------|
| `index.html` | What is on the page, in what order     | The skeleton   |
| `style.css`  | Colours, spacing and fonts             | The clothes    |
| `data.js`    | The list of incidents                  | The spreadsheet|
| `app.js`     | Counts, groups and fills in the page   | The brain      |

### Learning path (try these in order)

1. **Change the data**: add an incident to `data.js` and refresh the page.
2. **Change the look**: change a colour in `style.css` (the `:root` section).
3. **Change the logic**: add a new aging bucket in `app.js` (for example, "90+ days").
4. **Add a feature**: a filter by owner, next to the severity filter.
5. **Real-world step**: load the data from a CSV file instead of `data.js`.
