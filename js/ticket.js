document.addEventListener('DOMContentLoaded', () => {
    const flightForm = document.getElementById('flight-form');
    const searchBtn = document.getElementById('search-btn');
    const resultsContainer = document.getElementById('results-container');
    const flightsList = document.getElementById('flights-list');

    flightForm.addEventListener('submit', (e) => {
        e.preventDefault(); // Impede a página de recarregar

        // 1. Pegar os valores
        const origin = document.getElementById('origin').value;
        const destination = document.getElementById('destination').value;
        const date = document.getElementById('departure-date').value;

        // 2. Validação Simples
        if (!origin || !destination || !date) {
            alert("Por favor, preencha todos os campos!");
            return;
        }

        // 3. Efeito de Carregamento no Botão
        searchBtn.innerText = "Buscando voos...";
        searchBtn.disabled = true;
        searchBtn.style.opacity = "0.7";

        // Simula uma requisição de rede de 2 segundos
        setTimeout(() => {
            showResults(origin, destination);
            searchBtn.innerText = "Buscar Melhores Preços";
            searchBtn.disabled = false;
            searchBtn.style.opacity = "1";
        }, 2000);
    });

    function showResults(from, to) {
        resultsContainer.style.display = 'block';
        flightsList.innerHTML = ''; // Limpa resultados anteriores

        // Simulação de "Banco de Dados" de voos
        const mockFlights = [
            { comp: 'Latam', price: 'R$ 1.250', time: '08:30' },
            { comp: 'Gol', price: 'R$ 1.100', time: '14:20' },
            { comp: 'Azul', price: 'R$ 1.400', time: '21:00' }
        ];

        mockFlights.forEach(flight => {
            const card = document.createElement('div');
            card.className = 'search-card'; // Reutiliza seu CSS de card
            card.style.marginBottom = '20px';
            card.style.display = 'flex';
            card.style.justifyContent = 'space-between';
            card.style.alignItems = 'center';

            card.innerHTML = `
                <div>
                    <h3 style="color: var(--color-surface)">${flight.comp}</h3>
                    <p style="color: #666">${from} ➔ ${to}</p>
                    <small>Horário de partida: ${flight.time}</small>
                </div>
                <div style="text-align: right">
                    <h2 style="color: var(--color-primary)">${flight.price}</h2>
                    <button class="btn-main" style="padding: 10px 20px; font-size: 0.8rem">Selecionar</button>
                </div>
            `;
            flightsList.appendChild(card);
        });

        // Scroll suave para os resultados
        resultsContainer.scrollIntoView({ behavior: 'smooth' });
    }
});