// Função para carregar os contatos do localStorage
function loadContacts() {
    let contacts = JSON.parse(localStorage.getItem('contacts')) || [];
    const contactTableBody = document.querySelector('#contact-table tbody');
    const contactCount = document.getElementById('contact-count');
    contactTableBody.innerHTML = ''; // Limpar a tabela antes de renderizar
    contactCount.textContent = contacts.length;

    contacts.forEach((contact, index) => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${contact.name}</td>
            <td>${contact.email}</td>
            <td>${contact.phone}</td>
            <td>
                <button class="edit" onclick="editContact(${index})">Editar</button>
                <button class="delete" onclick="deleteContact(${index})">Excluir</button>
            </td>
        `;
        contactTableBody.appendChild(row);
    });
}

// Função para adicionar um novo contato
function addContact() {
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const phone = document.getElementById('phone').value;

    if (!name || !email || !phone) {
        alert('Por favor, preencha todos os campos!');
        return;
    }

    let contacts = JSON.parse(localStorage.getItem('contacts')) || [];
    contacts.push({ name, email, phone });

    localStorage.setItem('contacts', JSON.stringify(contacts));
    loadContacts(); // Atualiza a tabela
    clearFields(); // Limpa os campos após adicionar
}

// Função para excluir um contato
function deleteContact(index) {
    let contacts = JSON.parse(localStorage.getItem('contacts')) || [];
    contacts.splice(index, 1);
    localStorage.setItem('contacts', JSON.stringify(contacts));
    loadContacts(); // Atualiza a tabela após exclusão
}

// Função para editar um contato
function editContact(index) {
    let contacts = JSON.parse(localStorage.getItem('contacts')) || [];
    const contact = contacts[index];
    document.getElementById('name').value = contact.name;
    document.getElementById('email').value = contact.email;
    document.getElementById('phone').value = contact.phone;

    deleteContact(index); // Remove o contato para ser editado
}

// Função para limpar os campos de entrada
function clearFields() {
    document.getElementById('name').value = '';
    document.getElementById('email').value = '';
    document.getElementById('phone').value = '';
}

// Função para filtrar contatos
function filterContacts() {
    const filterText = document.getElementById('filter').value.toLowerCase();
    let contacts = JSON.parse(localStorage.getItem('contacts')) || [];
    const filteredContacts = contacts.filter(contact => contact.name.toLowerCase().includes(filterText));
    
    const contactTableBody = document.querySelector('#contact-table tbody');
    const contactCount = document.getElementById('contact-count');
    contactTableBody.innerHTML = ''; // Limpar a tabela antes de renderizar
    contactCount.textContent = filteredContacts.length;

    filteredContacts.forEach((contact, index) => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${contact.name}</td>
            <td>${contact.email}</td>
            <td>${contact.phone}</td>
            <td>
                <button class="edit" onclick="editContact(${index})">Editar</button>
                <button class="delete" onclick="deleteContact(${index})">Excluir</button>
            </td>
        `;
        contactTableBody.appendChild(row);
    });
}

// Carregar contatos ao iniciar
document.addEventListener('DOMContentLoaded', loadContacts);