function driveFolderFileLister() {
  var sheet = SpreadsheetApp.getActiveSheet();
  // Clear existing content before appending (optional)
  sheet.clearContents();
  // Append header row with additional fields
  sheet.appendRow(["Name", "File ID", "MIME Type", "Date Created", "Date Last Modified", "File Size (bytes)", "URL"]);

  var folder = DriveApp.getFolderById("YOUR_GG_DRIVE_FOLDER_ID"); // Your Folder ID here
  var contents = folder.getFiles();

  while (contents.hasNext()) {
    var file = contents.next();

    var data = [
      file.getName(),
      file.getId(),
      file.getMimeType(),
      file.getDateCreated(),
      file.getLastUpdated(),
      file.getSize(),
      file.getUrl()
    ];

    sheet.appendRow(data);
  }
}
