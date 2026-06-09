document.querySelectorAll(".booking-form").forEach((form) => {
  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const data = {
      date: form.querySelector("[name='booking-date']").value,
      time: form.querySelector("[name='booking-time']").value,
      guests: form.querySelector("[name='booking-guests']").value,
      name: form.querySelector("[name='booking-name']").value.trim(),
      notes: form.querySelector("[name='booking-notes']").value.trim(),
    };

    if (!data.date || !data.time || !data.guests || !data.name) {
      return;
    }

    window.open(getReservationUrl(data), "_blank", "noopener,noreferrer");
  });
});
