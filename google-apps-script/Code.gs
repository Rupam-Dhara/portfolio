/**
 * Google Apps Script backend for the portfolio contact form.
 *
 * SETUP
 * 1. Create a Google Sheet. Rename the first tab to "Leads" (or update SHEET_NAME below).
 *    Add a header row: Timestamp | Name | Email | Message | Source
 * 2. In the Sheet, open Extensions -> Apps Script.
 * 3. Delete any starter code and paste this whole file in.
 * 4. Click Deploy -> New deployment -> select type "Web app".
 *      - Execute as: Me
 *      - Who has access: Anyone
 * 5. Click Deploy, authorize the permissions Google asks for.
 * 6. Copy the Web app URL it gives you (ends in /exec).
 * 7. Put that URL into the portfolio project's .env file as:
 *      VITE_GOOGLE_SCRIPT_URL=https://script.google.com/macros/s/XXXXXXXX/exec
 * 8. Redeploy this script any time you edit it (Deploy -> Manage deployments -> Edit -> New version).
 */

const SHEET_NAME = 'Leads'
const HEADERS = ['Timestamp', 'Name', 'Email', 'Message', 'Source']

function doPost(e) {
  try {
    // Helpful for debugging: open Apps Script -> View -> Executions to see
    // exactly what the server received for any submission.
    Logger.log('parameter: ' + JSON.stringify(e.parameter))
    Logger.log('postData: ' + JSON.stringify(e.postData))

    const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(SHEET_NAME)
      || SpreadsheetApp.getActiveSpreadsheet().insertSheet(SHEET_NAME)

    ensureHeaderRow(sheet)

    // The front end sends Content-Type: application/x-www-form-urlencoded,
    // which Apps Script auto-parses into e.parameter. Fall back to manually
    // parsing the raw body if e.parameter ever comes back empty (e.g. the
    // request arrives with a different content type for any reason).
    const params = (e.parameter && Object.keys(e.parameter).length > 0)
      ? e.parameter
      : parseFormBody(e.postData ? e.postData.contents : '')

    const name = params.name || ''
    const email = params.email || ''
    const message = params.message || ''
    const source = params.source || 'portfolio-site'
    const timestamp = params.timestamp || new Date().toISOString()

    sheet.appendRow([timestamp, name, email, message, source])

    return jsonResponse({ result: 'success' })
  } catch (err) {
    return jsonResponse({ result: 'error', message: err.message })
  }
}

function ensureHeaderRow(sheet) {
  const currentHeader = sheet.getRange(1, 1, 1, HEADERS.length).getValues()[0]
  const isCorrect = HEADERS.every((h, i) => currentHeader[i] === h)
  if (!isCorrect) {
    sheet.getRange(1, 1, 1, HEADERS.length).setValues([HEADERS])
  }
}

function parseFormBody(raw) {
  const params = {}
  if (!raw) return params
  raw.split('&').forEach((pair) => {
    if (!pair) return
    const idx = pair.indexOf('=')
    const rawKey = idx === -1 ? pair : pair.substring(0, idx)
    const rawValue = idx === -1 ? '' : pair.substring(idx + 1)
    const key = decodeURIComponent(rawKey.replace(/\+/g, ' '))
    const value = decodeURIComponent(rawValue.replace(/\+/g, ' '))
    params[key] = value
  })
  return params
}

function doGet() {
  return jsonResponse({ status: 'ok', message: 'Portfolio contact endpoint is live.' })
}

function jsonResponse(obj) {
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON)
}
