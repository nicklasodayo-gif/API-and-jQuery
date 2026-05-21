    $("#loadBtn").click(function(){

      $("#loading").fadeIn();     //animation

      //loads

      $.ajax({           //sends get req to fake api

        url:"https://jsonplaceholder.typicode.com/users",
        method:"GET",

        success:function(users){    //runs when get is successfull

          $("#loading").fadeOut();    //removes the animation

          $("#usersContainer").html("");   //prevents duplicte cards

          users.forEach(function(user,index){   //loops every user

            //allows use of html   >>

            $("#usersContainer").append(`  

              <div class="col-md-4">

                <div class="user-card">

                  <div class="avatar">
                    ${user.name.charAt(0)}  
                  </div>

                  <h3>${user.name}</h3>

                  <p class="info">
                    <i class="fa-solid fa-envelope"></i>
                    ${user.email}
                  </p>

                  <p class="info">
                    <i class="fa-solid fa-phone"></i>
                    ${user.phone}
                  </p>

                  <p class="info">
                    <i class="fa-solid fa-location-dot"></i>
                    ${user.address.city}
                  </p>

                  <p class="info">
                    <i class="fa-solid fa-building"></i>
                    ${user.company.name}
                  </p>

                </div>

              </div>

            `);

          });

        }

      });

    });

    // Hide
    $("#hideBtn").click(function(){

      $("#usersContainer").slideUp();

    });

    // Show
    $("#showBtn").click(function(){

      $("#usersContainer").slideDown();

    });
