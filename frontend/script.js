fetch('/api/user')
  .then(res => res.json())
  .then(data => {
    if (!data.name) {
      window.location.href = "/";
      return;
    }

    document.getElementById('welcome').innerText =
      `Welcome, ${data.name}`;

    // Set initials in avatar
    const initials = data.name
      .split(' ')
      .map(n => n[0])
      .join('')
      .toUpperCase();

    document.getElementById('initials').innerText = initials;
  });