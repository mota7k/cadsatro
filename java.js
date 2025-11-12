const form = document.getElementById('clientForm');
const clientList = document.getElementById('clientList');

// Carregar clientes salvos
let clients = JSON.parse(localStorage.getItem('clients')) || [];
clients.forEach(client => addClientToDOM(client));

form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const phone = document.getElementById('phone').value;

    const client = { name, email, phone };
    clients.push(client);

    localStorage.setItem('clients', JSON.stringify(clients));
    addClientToDOM(client);

    form.reset();
});

function addClientToDOM(client) {
    const li = document.createElement('li');
    li.textContent = `${client.name} - ${client.email} - ${client.phone}`;
    clientList.appendChild(li);
}