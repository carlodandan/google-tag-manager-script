// Please change all the classes or id attributes in this feild if you ever wanna customized or used it.
// Note: This script was personalized for Booking with Custom Field such as Pet Name
// Mainly used for Systeme.io Platform, but can still be used for other things.

// 1. Ensure the dataLayer array exists so we don't get errors pushing to it
  window.dataLayer = window.dataLayer || [];

  // 2. Listen to all clicks on the document (solves the systeme.io dynamic loading issue)
  document.addEventListener('click', function(event) {
    
    // 3. Check if the click happened on (or inside) your specific button
    // Notice the dot before both classes and no space between them
    var button = event.target.closest('.sc-dEkLRj.erXkvS');
    
    if (button) {
      try {
        // 4. Grab the values using the exact variable names we'll use later
        var firstname = document.querySelector("#field-c0a3c9e5").value;
        var lastname = document.querySelector("#field-e00cc6fa").value;
        var petname = document.querySelector("#field-e7c7bdb1").value;
        var email = document.querySelector("#field-f6e2bd2b").value;
        var phone = document.querySelector("#field-8623bb34").value;

        // 5. Validate and push to GTM
        if (firstname && email && email.includes('@')) {
          window.dataLayer.push({
            event: 'booking_tag_event',
            Firstname: firstname,
            Lastname: lastname,
            Petname: petname,
            Email: email,
            Phone: phone
          });
          
          // Optional: Log to console to verify it worked during testing
          console.log("booking_tag_event fired successfully!");
        }
      } catch (error) {
        console.error("GTM Tracking Error: Could not find one or more form fields.", error);
      }
    }
  });
