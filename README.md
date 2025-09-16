## Overview
This Google Apps Script project allows you to list all files located inside a specific Google Drive folder. The script writes file metadata including file name, file ID, MIME type, creation date, last modified date, file size, and a direct URL link into the active Google Sheet for easy management, tracking, and processing.

## Features
- Retrieves multiple useful metadata fields for each file in a specified Drive folder:
  - File Name
  - File ID
  - MIME Type (file type)
  - Date Created
  - Date Last Modified
  - File Size in bytes
  - File URL (link to open the file)
- Automatically appends this data as rows in the active Google Sheet.
- Simple to customize by updating the folder ID in the script.

## Usage
1. Open a Google Sheet where you want the file list to appear.
2. Open the Apps Script editor from Extensions > Apps Script.
3. Copy and paste my example code
4. Replace the folder ID in the script (`DriveApp.getFolderById("YOUR_GG_DRIVE_FOLDER_ID")`) with your target folder's ID.
5. Run the `listFilesInFolder` function.
6. The sheet will populate with rows containing file metadata for each file in the folder.