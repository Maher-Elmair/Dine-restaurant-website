// for a page index 
function showEvent(event, eventImageId, eventDetailsId) {
  const events = document.getElementsByClassName("item");
  const eventImages = document.getElementsByClassName("images");
  const eventDetails = document.getElementsByClassName("details");
  let i;

  // Close all details when an event is clicked in the menu.
  for (i = 0; i < eventDetails.length; i++) {
    eventDetails[i].style.display = "none";
    eventImages[i].style.display = "none";
  }

  // Take away active-class if it exists in this event.
  for (i = 0; i < events.length; i++) {
    events[i].className = events[i].className.replace("active", "");
  }

  // Show active event.
  document.getElementById(eventImageId).style.display = "block";
  document.getElementById(eventDetailsId).style.display = "block";
  event.currentTarget.className += " active";
}
