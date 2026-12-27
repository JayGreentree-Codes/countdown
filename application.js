$(function () {
    var days;
    var hours;
    var minutes;
    var seconds;
    var intervalId;

    function goLive() {
      $('#churchonline_counter .live').show();
      $('#churchonline_counter .time, #churchonline_counter .info').hide();
    }

    $.ajax({
      url: "https://live.jaygreentree.codes/api/v1/events/current",
      success: function (data) {
        $('#churchonline_counter').show();

        // 1. Check the boolean is_live property instead of current_timestamp
        if (data.is_live === true) {
          goLive();
        }
        // 2. Check inside data.event for the timestamp
        else if (data.event && typeof(data.event.timestamp) !== "undefined") {
          // 3. Map to data.event.title and handle the missing description
          $("#churchonline_counter .title").html(data.event.title);
          $("#churchonline_counter .description").html(data.event.description || "");

          var seconds_till = data.event.timestamp - (new Date().getTime() / 1000);

          // Prevent negative numbers if the event time has just passed
          if (seconds_till <= 0) {
            goLive();
            return;
          }

          days = Math.floor(seconds_till / 86400);
          hours = Math.floor((seconds_till % 86400) / 3600);
          minutes = Math.floor((seconds_till % 3600) / 60);
          seconds = Math.floor(seconds_till % 60);

          intervalId = setInterval(function () {
            if (--seconds < 0) {
              seconds = 59;
              if (--minutes < 0) {
                minutes = 59;
                if (--hours < 0) {
                  hours = 23;
                  if (--days < 0) {
                    days = 0;
                  }
                }
              }
            }

            $("#churchonline_counter .days").html((days.toString().length < 2) ? "0"+days : days);
            $("#churchonline_counter .hours").html((hours.toString().length < 2) ? "0"+hours : hours);
            $("#churchonline_counter .minutes").html((minutes.toString().length < 2) ? "0"+minutes : minutes);
            $("#churchonline_counter .seconds").html((seconds.toString().length < 2) ? "0"+seconds : seconds);

            if (seconds == 0 && minutes == 0 && hours == 0 && days == 0) {
              goLive();
              clearInterval(intervalId);
            }
          }, 1000);
        }
      }
    });
  });
