fetch('/api/health')
  .then(response => response.json())
  .then(data => {
    document.getElementById('server-status').textContent = data.status === 'ok' ? 'Connected' : 'Unavailable';
  })
  .catch(() => {
    document.getElementById('server-status').textContent = 'Unavailable';
  });
