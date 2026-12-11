import { useState } from "react";
import ClientCard from "./components/ClientCard.jsx";

const initialClients = [
  {
    id: "1",
    name: "Анна Петрова",
    email: "anna@example.com",
    active: true,
  },
  {
    id: "2",
    name: "Иван Сидоров",
    email: "ivan@example.com",
    active: false,
  },
  {
    id: "3",
    name: "Мария Смирнова",
    email: "maria@example.com",
    active: true,
  },
];

export default function App() {
  const [clients, setClients] = useState(initialClients);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [query, setQuery] = useState("");
  const [onlyActive, setOnlyActive] = useState(false); 


  const handleAdd = (event) => {
    event.preventDefault();

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();

    if (!trimmedName || !trimmedEmail) {
      return;
    }

    const newClient = {
      id: String(Date.now()),
      name: trimmedName,
      email: trimmedEmail,
      active: true,
    };

    setClients((prevClients) => [...prevClients, newClient]);
    setName("");
    setEmail("");
  };
  const handleRemove = (id) => {
    setClients((prevClients) => prevClients.filter((client) => client.id !== id));
  };
  const toggleStatus = (id) => {
    setClients((prevClients) =>
      prevClients.map((client) =>
        client.id === id ? { ...client, active: !client.active } : client
      )
    );
  };
  const visibleClients = clients.filter((client) => {
    const matchesQuery = client.name
      .toLowerCase()
      .includes(query.trim().toLowerCase());
    const matchesActive = !onlyActive || client.active;

    return matchesQuery && matchesActive;
  });

  return (
    <main className="shell">
      <p className="eyebrow"></p>
      <h1>Client Manager</h1>
      <p className="lead">
        Добавляйте клиентов, ищите по имени и управляйте статусом.
      </p>

      <section className="panel">
        <h2>Новый клиент</h2>
        <form className="form-grid" onSubmit={handleAdd}>
          <div className="field">
            <label htmlFor="clientName">Имя</label>
            <input
              id="clientName"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Фамилия Имя"
            />
          </div>

          <div className="field">
            <label htmlFor="clientEmail">Email</label>
            <input
              id="clientEmail"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="client@example.com"
            />
          </div>

          <button type="submit">Добавить</button>
        </form>

        <div className="toolbar" style={{ marginTop: 26 }}>
          <div className="field" style={{ flex: 1, minWidth: 220 }}>
            <label htmlFor="search">Поиск по имени</label>
            <input
              id="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Начните вводить имя"
            />
          </div>
          <label
            style={{
              display: "flex",
              alignItems: "center",
              gap: 8,
              cursor: "pointer",
            }}
          >
            <input
              type="checkbox"
              checked={onlyActive}
              onChange={(e) => setOnlyActive(e.target.checked)}
            />
            Только активные
          </label>

          <span className="pill">Всего клиентов: {clients.length}</span>
        </div>

        <div aria-live="polite">
          {visibleClients.length === 0 ? (
            <p className="muted">Ничего не найдено</p>
          ) : (
            visibleClients.map((client) => (
              <ClientCard
                key={client.id}
                client={client}
                onRemove={handleRemove}
                onToggle={toggleStatus}
              />
            ))
          )}
        </div>
      </section>
    </main>
  );
}
