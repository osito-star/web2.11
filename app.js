function generarQR() {
  let nombre = document.getElementById('input1').value.trim();
  let correo = document.getElementById('input2').value.trim();
  let institucion = document.getElementById('input3').value.trim();
  let dependencia = document.getElementById('input4').value.trim();

  if (!nombre && !correo && !institucion && !dependencia) {
    alert("Por favor, llena al menos un campo para generar el código QR.");
    return;
  }

  // Generar texto único (agregamos timestamp)
  let idUnico = Date.now(); // número único basado en tiempo
  let textoQR = `ID:${idUnico} | Nombre:${nombre} | Correo:${correo} | Institución:${institucion} | Dependencia:${dependencia}`;
  
  let qrCodeURL = 'https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=' + encodeURIComponent(textoQR);

  // Crear nuevo registro
  let registroDiv = document.createElement('div');
  registroDiv.classList.add('registro');

  let infoDiv = document.createElement('div');
  infoDiv.classList.add('info');
  infoDiv.innerHTML = `
    <p><strong>ID:</strong> ${idUnico}</p>
    <p><strong>Nombre:</strong> ${nombre || '-'}</p>
    <p><strong>Correo:</strong> ${correo || '-'}</p>
    <p><strong>Institución:</strong> ${institucion || '-'}</p>
    <p><strong>Dependencia:</strong> ${dependencia || '-'}</p>
  `;

  let qrDiv = document.createElement('div');
  qrDiv.classList.add('qr');
  let qrImg = document.createElement('img');
  qrImg.src = qrCodeURL;
  qrImg.alt = "Código QR";
  qrDiv.appendChild(qrImg);

  registroDiv.appendChild(infoDiv);
  registroDiv.appendChild(qrDiv);

  document.getElementById('registros').prepend(registroDiv);

  // Limpiar campos
  document.getElementById('input1').value = '';
  document.getElementById('input2').value = '';
  document.getElementById('input3').value = '';
  document.getElementById('input4').value = '';
}
