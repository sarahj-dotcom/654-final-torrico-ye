var requestNumber = 0;

function loadArtwork(id) {
  // Remember this click so an older request cannot replace the latest choice.
  requestNumber = requestNumber + 1;
  var thisRequest = requestNumber;
  var status = document.getElementById("artwork-status");
  var result = document.getElementById("artwork-result");
  result.style.display = "none";
  status.textContent = "Loading artwork from The Met. If it does not appear, try again.";

  // Ask The Met for the selected painting and read the JSON it sends back.
  var url = "https://collectionapi.metmuseum.org/public/collection/v1/objects/" + id;
  fetch(url).then(function(response) {
    return response.json();
  }).then(function(artwork) {
    if (thisRequest != requestNumber) {
      return;
    }
    if (artwork.objectID != id) {
      status.textContent = "The Met could not find this artwork. Please try again.";
      return;
    }

  // Use the API data to fill in the artwork details.
    document.getElementById("artwork-title").textContent = artwork.title;
    document.getElementById("artwork-details").textContent = artwork.artistDisplayName + " · " + artwork.objectDate;
    var image = document.getElementById("artwork-image");
    image.src = artwork.primaryImageSmall;
    image.alt = artwork.title + " by " + artwork.artistDisplayName;
    document.getElementById("artwork-link").href = artwork.objectURL;
    result.style.display = "block";
    status.textContent = "Artwork loaded.";
  });
}
