// ========================================
// PROGRAMACIÓN FUNCIONAL - FUNCIONES PURAS
// ========================================

/**
 * Obtiene el estado actual de la aplicación desde localStorage
 * @returns {Object} Estado de la aplicación
 */
const getState = () => ({
    budget: parseFloat(localStorage.getItem('budget')) || 0,
    expenses: JSON.parse(localStorage.getItem('expenses')) || [],
    theme: localStorage.getItem('theme') || 'light'
});

/**
 * Guarda el presupuesto en localStorage
 * @param {number} budget - Presupuesto a guardar
 */
const saveBudget = (budget) => {
    localStorage.setItem('budget', budget.toString());
};

/**
 * Guarda los gastos en localStorage
 * @param {Array} expenses - Array de gastos
 */
const saveExpenses = (expenses) => {
    localStorage.setItem('expenses', JSON.stringify(expenses));
};

/**
 * Guarda el tema en localStorage
 * @param {string} theme - Tema a guardar
 */
const saveTheme = (theme) => {
    localStorage.setItem('theme', theme);
};

/**
 * Calcula el total gastado
 * @param {Array} expenses - Array de gastos
 * @returns {number} Total gastado
 */
const calculateTotalSpent = (expenses) => 
    expenses.reduce((total, expense) => total + parseFloat(expense.amount), 0);

/**
 * Calcula el disponible
 * @param {number} budget - Presupuesto total
 * @param {number} spent - Total gastado
 * @returns {number} Disponible
 */
const calculateAvailable = (budget, spent) => budget - spent;

/**
 * Formatea un número como moneda
 * @param {number} amount - Cantidad a formatear
 * @returns {string} Cantidad formateada
 */
const formatCurrency = (amount) => 
    `$${parseFloat(amount).toFixed(2)}`;

/**
 * Genera un ID único
 * @returns {string} ID único
 */
const generateId = () => 
    Date.now().toString(36) + Math.random().toString(36).substr(2);

/**
 * Obtiene la fecha actual formateada
 * @returns {string} Fecha formateada
 */
const getCurrentDate = () => {
    const now = new Date();
    const options = { year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit' };
    return now.toLocaleDateString('es-ES', options);
};

/**
 * Filtra gastos por categoría
 * @param {Array} expenses - Array de gastos
 * @param {string} category - Categoría a filtrar
 * @returns {Array} Gastos filtrados
 */
const filterByCategory = (expenses, category) => 
    category === 'Todas' ? expenses : expenses.filter(expense => expense.category === category);

/**
 * Filtra gastos por búsqueda
 * @param {Array} expenses - Array de gastos
 * @param {string} searchTerm - Término de búsqueda
 * @returns {Array} Gastos filtrados
 */
const filterBySearch = (expenses, searchTerm) => 
    expenses.filter(expense => 
        expense.description.toLowerCase().includes(searchTerm.toLowerCase())
    );

/**
 * Agrupa gastos por categoría
 * @param {Array} expenses - Array de gastos
 * @returns {Object} Gastos agrupados por categoría
 */
const groupByCategory = (expenses) => 
    expenses.reduce((acc, expense) => {
        const category = expense.category;
        acc[category] = (acc[category] || 0) + parseFloat(expense.amount);
        return acc;
    }, {});

/**
 * Calcula estadísticas de los gastos
 * @param {Array} expenses - Array de gastos
 * @returns {Object} Estadísticas
 */
const calculateStats = (expenses) => {
    if (expenses.length === 0) {
        return { total: 0, average: 0, max: 0, min: 0 };
    }
    
    const amounts = expenses.map(e => parseFloat(e.amount));
    return {
        total: expenses.length,
        average: amounts.reduce((a, b) => a + b, 0) / amounts.length,
        max: Math.max(...amounts),
        min: Math.min(...amounts)
    };
};

/**
 * Crea un nuevo gasto
 * @param {string} description - Descripción del gasto
 * @param {number} amount - Monto del gasto
 * @param {string} category - Categoría del gasto
 * @returns {Object} Nuevo gasto
 */
const createExpense = (description, amount, category) => ({
    id: generateId(),
    description,
    amount: parseFloat(amount),
    category,
    date: getCurrentDate()
});

/**
 * Agrega un gasto al array de gastos
 * @param {Array} expenses - Array de gastos
 * @param {Object} newExpense - Nuevo gasto
 * @returns {Array} Nuevo array de gastos
 */
const addExpense = (expenses, newExpense) => [...expenses, newExpense];

/**
 * Elimina un gasto del array
 * @param {Array} expenses - Array de gastos
 * @param {string} id - ID del gasto a eliminar
 * @returns {Array} Nuevo array sin el gasto
 */
const removeExpense = (expenses, id) => 
    expenses.filter(expense => expense.id !== id);

/**
 * Actualiza un gasto
 * @param {Array} expenses - Array de gastos
 * @param {string} id - ID del gasto a actualizar
 * @param {Object} updatedData - Datos actualizados
 * @returns {Array} Nuevo array con el gasto actualizado
 */
const updateExpense = (expenses, id, updatedData) => 
    expenses.map(expense => 
        expense.id === id ? { ...expense, ...updatedData } : expense
    );

/**
 * Obtiene el color de la categoría
 * @param {string} category - Categoría
 * @returns {string} Clase de color
 */
const getCategoryColor = (category) => {
    const colors = {
        'Salud': 'primary',
        'Comida': 'success',
        'Casa': 'warning',
        'Carro': 'info',
        'Entretenimiento': 'danger',
        'Otros': 'secondary'
    };
    return colors[category] || 'secondary';
};

/**
 * Convierte gastos a formato CSV
 * @param {Array} expenses - Array de gastos
 * @returns {string} Datos en formato CSV
 */
const expensesToCSV = (expenses) => {
    const headers = 'Descripción,Monto,Categoría,Fecha\n';
    const rows = expenses.map(e => 
        `"${e.description}",${e.amount},"${e.category}","${e.date}"`
    ).join('\n');
    return headers + rows;
};

// ========================================
// ESTADO DE LA APLICACIÓN
// ========================================

let appState = {
    currentFilter: 'Todas',
    currentSearch: '',
    selectedCategory: '',
    chart: null,
    barChart: null
};

// ========================================
// FUNCIONES DE RENDERIZADO
// ========================================

/**
 * Actualiza los totales en la UI
 */
const updateTotals = () => {
    const state = getState();
    const totalSpent = calculateTotalSpent(state.expenses);
    const available = calculateAvailable(state.budget, totalSpent);
    
    document.getElementById('totalBudget').textContent = formatCurrency(state.budget);
    document.getElementById('totalSpent').textContent = formatCurrency(totalSpent);
    document.getElementById('available').textContent = formatCurrency(available);
    
    // Cambiar color según disponible
    const availableElement = document.getElementById('available');
    availableElement.className = available >= 0 ? 'text-success fw-bold' : 'text-danger fw-bold';
};

/**
 * Actualiza las estadísticas
 */
const updateStats = () => {
    const state = getState();
    const stats = calculateStats(state.expenses);
    
    document.getElementById('statsTotal').textContent = stats.total;
    document.getElementById('statsAverage').textContent = formatCurrency(stats.average);
    document.getElementById('statsMax').textContent = formatCurrency(stats.max);
    document.getElementById('statsMin').textContent = formatCurrency(stats.min);
    
    // Actualizar barra de progreso del presupuesto
    updateBudgetProgress();
};

/**
 * Actualiza la barra de progreso del presupuesto
 */
const updateBudgetProgress = () => {
    const state = getState();
    const totalSpent = calculateTotalSpent(state.expenses);
    const percentage = state.budget > 0 ? (totalSpent / state.budget) * 100 : 0;
    
    const progressBar = document.getElementById('budgetProgressBar');
    const percentageText = document.getElementById('budgetPercentage');
    const progressText = document.getElementById('budgetProgressText');
    
    // Actualizar porcentaje
    percentageText.textContent = `${percentage.toFixed(1)}%`;
    progressText.textContent = `${formatCurrency(totalSpent)} / ${formatCurrency(state.budget)}`;
    
    // Actualizar ancho de la barra
    progressBar.style.width = `${Math.min(percentage, 100)}%`;
    
    // Cambiar color según porcentaje
    progressBar.className = 'progress-bar progress-bar-striped progress-bar-animated';
    if (percentage < 50) {
        progressBar.classList.add('bg-success');
    } else if (percentage < 80) {
        progressBar.classList.add('bg-warning');
    } else {
        progressBar.classList.add('bg-danger');
    }
};

/**
 * Renderiza la lista de gastos
 */
const renderExpenses = () => {
    const state = getState();
    let filteredExpenses = filterByCategory(state.expenses, appState.currentFilter);
    
    if (appState.currentSearch) {
        filteredExpenses = filterBySearch(filteredExpenses, appState.currentSearch);
    }
    
    const expensesList = document.getElementById('expensesList');
    const emptyState = document.getElementById('emptyState');
    const expenseCount = document.getElementById('expenseCount');
    
    // Actualizar contador
    expenseCount.textContent = `${filteredExpenses.length} gasto${filteredExpenses.length !== 1 ? 's' : ''} registrado${filteredExpenses.length !== 1 ? 's' : ''}`;
    
    // Mostrar estado vacío si no hay gastos
    if (filteredExpenses.length === 0) {
        expensesList.innerHTML = '';
        emptyState.classList.remove('d-none');
        return;
    }
    
    emptyState.classList.add('d-none');
    
    // Renderizar gastos
    expensesList.innerHTML = filteredExpenses.map(expense => `
        <div class="expense-item" data-id="${expense.id}">
            <div class="d-flex justify-content-between align-items-start">
                <div class="flex-grow-1">
                    <div class="expense-description fw-bold">${expense.description}</div>
                    <div class="expense-date">
                        <i class="bi bi-calendar3"></i> ${expense.date}
                    </div>
                    <span class="badge bg-${getCategoryColor(expense.category)} expense-category-badge mt-2">
                        ${expense.category}
                    </span>
                </div>
                <div class="d-flex flex-column align-items-end">
                    <div class="expense-amount text-danger mb-2">
                        ${formatCurrency(expense.amount)}
                    </div>
                    <div class="expense-actions">
                        <button class="btn btn-sm btn-outline-primary btn-action edit-expense" 
                                data-id="${expense.id}" title="Editar">
                            <i class="bi bi-pencil"></i>
                        </button>
                        <button class="btn btn-sm btn-outline-danger btn-action delete-expense" 
                                data-id="${expense.id}" title="Eliminar">
                            <i class="bi bi-trash"></i>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    `).join('');
    
    // Agregar event listeners a los botones
    document.querySelectorAll('.delete-expense').forEach(btn => {
        btn.addEventListener('click', handleDeleteExpense);
    });
    
    document.querySelectorAll('.edit-expense').forEach(btn => {
        btn.addEventListener('click', handleEditExpense);
    });
};

/**
 * Actualiza el gráfico de categorías
 */
const updateChart = () => {
    const state = getState();
    const categoryData = groupByCategory(state.expenses);
    
    const ctx = document.getElementById('categoryChart');
    
    // Destruir gráfico anterior si existe
    if (appState.chart) {
        appState.chart.destroy();
    }
    
    // Si no hay gastos, mostrar mensaje
    if (state.expenses.length === 0) {
        ctx.getContext('2d').clearRect(0, 0, ctx.width, ctx.height);
        return;
    }
    
    const categories = Object.keys(categoryData);
    const amounts = Object.values(categoryData);
    
    const colors = categories.map(cat => {
        const colorMap = {
            'Salud': '#0d6efd',
            'Comida': '#198754',
            'Casa': '#ffc107',
            'Carro': '#0dcaf0',
            'Entretenimiento': '#dc3545',
            'Otros': '#6c757d'
        };
        return colorMap[cat] || '#6c757d';
    });
    
    appState.chart = new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: categories,
            datasets: [{
                data: amounts,
                backgroundColor: colors,
                borderWidth: 2,
                borderColor: '#fff'
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                legend: {
                    position: 'bottom',
                    labels: {
                        padding: 15,
                        font: {
                            size: 12
                        }
                    }
                },
                tooltip: {
                    callbacks: {
                        label: (context) => {
                            const label = context.label || '';
                            const value = formatCurrency(context.parsed);
                            const total = context.dataset.data.reduce((a, b) => a + b, 0);
                            const percentage = ((context.parsed / total) * 100).toFixed(1);
                            return `${label}: ${value} (${percentage}%)`;
                        }
                    }
                }
            }
        }
    });
};

/**
 * Actualiza toda la UI
 */
const updateUI = () => {
    updateTotals();
    updateStats();
    renderExpenses();
    updateChart();
};

// ========================================
// MANEJADORES DE EVENTOS
// ========================================

/**
 * Maneja el inicio de la aplicación
 */
const handleStart = () => {
    const budgetInput = document.getElementById('initialBudget');
    const budget = parseFloat(budgetInput.value);
    
    if (!budget || budget <= 0) {
        Swal.fire({
            icon: 'error',
            title: 'Error',
            text: 'Por favor ingresa un presupuesto válido',
            confirmButtonColor: '#0d6efd'
        });
        return;
    }
    
    saveBudget(budget);
    
    document.getElementById('budgetSetup').classList.add('d-none');
    document.getElementById('mainApp').classList.remove('d-none');
    
    updateUI();
    
    Swal.fire({
        icon: 'success',
        title: '¡Excelente!',
        text: `Presupuesto de ${formatCurrency(budget)} configurado`,
        timer: 2000,
        showConfirmButton: false
    });
};

/**
 * Maneja la selección de categoría
 */
const handleCategorySelect = (event) => {
    const button = event.currentTarget;
    const category = button.dataset.category;
    
    // Remover active de todos los botones
    document.querySelectorAll('.category-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    
    // Agregar active al botón seleccionado
    button.classList.add('active');
    
    // Guardar categoría seleccionada
    appState.selectedCategory = category;
    document.getElementById('category').value = category;
    document.getElementById('categoryError').textContent = '';
};

/**
 * Maneja el envío del formulario
 */
const handleFormSubmit = (event) => {
    event.preventDefault();
    
    const description = document.getElementById('description').value.trim();
    const amount = document.getElementById('amount').value;
    const category = appState.selectedCategory;
    
    // Validar categoría
    if (!category) {
        document.getElementById('categoryError').textContent = 'Por favor selecciona una categoría';
        return;
    }
    
    // Validar que el gasto no exceda el disponible
    const state = getState();
    const totalSpent = calculateTotalSpent(state.expenses);
    const available = calculateAvailable(state.budget, totalSpent);
    
    if (parseFloat(amount) > available) {
        Swal.fire({
            icon: 'warning',
            title: 'Presupuesto insuficiente',
            text: `Solo tienes ${formatCurrency(available)} disponible`,
            confirmButtonColor: '#0d6efd'
        });
        return;
    }
    
    // Crear y agregar gasto
    const newExpense = createExpense(description, amount, category);
    const updatedExpenses = addExpense(state.expenses, newExpense);
    saveExpenses(updatedExpenses);
    
    // Resetear formulario
    document.getElementById('expenseForm').reset();
    document.querySelectorAll('.category-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    appState.selectedCategory = '';
    
    // Actualizar UI
    updateUI();
    
    // Mostrar alerta
    Swal.fire({
        icon: 'success',
        title: '¡Gasto agregado!',
        text: `${description} - ${formatCurrency(amount)}`,
        timer: 2000,
        showConfirmButton: false
    });
};

/**
 * Maneja la eliminación de un gasto
 */
const handleDeleteExpense = (event) => {
    const id = event.currentTarget.dataset.id;
    const state = getState();
    const expense = state.expenses.find(e => e.id === id);
    
    Swal.fire({
        title: '¿Estás seguro?',
        text: `Se eliminará el gasto: ${expense.description}`,
        icon: 'warning',
        showCancelButton: true,
        confirmButtonColor: '#dc3545',
        cancelButtonColor: '#6c757d',
        confirmButtonText: 'Sí, eliminar',
        cancelButtonText: 'Cancelar'
    }).then((result) => {
        if (result.isConfirmed) {
            const updatedExpenses = removeExpense(state.expenses, id);
            saveExpenses(updatedExpenses);
            updateUI();
            
            Swal.fire({
                icon: 'success',
                title: 'Eliminado',
                text: 'El gasto ha sido eliminado',
                timer: 2000,
                showConfirmButton: false
            });
        }
    });
};

/**
 * Maneja la edición de un gasto
 */
const handleEditExpense = (event) => {
    const id = event.currentTarget.dataset.id;
    const state = getState();
    const expense = state.expenses.find(e => e.id === id);
    
    Swal.fire({
        title: 'Editar Gasto',
        html: `
            <div class="text-start">
                <div class="mb-3">
                    <label class="form-label">Descripción</label>
                    <input type="text" id="edit-description" class="form-control" value="${expense.description}">
                </div>
                <div class="mb-3">
                    <label class="form-label">Monto</label>
                    <input type="number" id="edit-amount" class="form-control" value="${expense.amount}" step="0.01">
                </div>
            </div>
        `,
        showCancelButton: true,
        confirmButtonColor: '#0d6efd',
        cancelButtonColor: '#6c757d',
        confirmButtonText: 'Guardar',
        cancelButtonText: 'Cancelar',
        preConfirm: () => {
            const description = document.getElementById('edit-description').value;
            const amount = document.getElementById('edit-amount').value;
            
            if (!description || !amount || amount <= 0) {
                Swal.showValidationMessage('Por favor completa todos los campos');
                return false;
            }
            
            return { description, amount };
        }
    }).then((result) => {
        if (result.isConfirmed) {
            const updatedExpenses = updateExpense(state.expenses, id, result.value);
            saveExpenses(updatedExpenses);
            updateUI();
            
            Swal.fire({
                icon: 'success',
                title: 'Actualizado',
                text: 'El gasto ha sido actualizado',
                timer: 2000,
                showConfirmButton: false
            });
        }
    });
};

/**
 * Maneja el filtrado por categoría
 */
const handleFilter = (event) => {
    const filter = event.currentTarget.dataset.filter;
    appState.currentFilter = filter;
    
    // Actualizar botones activos
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.classList.remove('active');
        btn.classList.add('btn-outline-primary');
        btn.classList.remove('btn-primary');
    });
    
    event.currentTarget.classList.add('active');
    event.currentTarget.classList.remove('btn-outline-primary');
    event.currentTarget.classList.add('btn-primary');
    
    renderExpenses();
};

/**
 * Maneja la búsqueda
 */
const handleSearch = (event) => {
    appState.currentSearch = event.target.value;
    renderExpenses();
};

/**
 * Maneja el reseteo de todos los datos
 */
const handleReset = () => {
    Swal.fire({
        title: '¿Resetear todo?',
        text: 'Se eliminarán todos los gastos y configuraciones',
        icon: 'warning',
        showCancelButton: true,
        confirmButtonColor: '#dc3545',
        cancelButtonColor: '#6c757d',
        confirmButtonText: 'Sí, resetear',
        cancelButtonText: 'Cancelar'
    }).then((result) => {
        if (result.isConfirmed) {
            saveExpenses([]);
            updateUI();
            
            Swal.fire({
                icon: 'success',
                title: 'Reseteado',
                text: 'Todos los gastos han sido eliminados',
                timer: 2000,
                showConfirmButton: false
            });
        }
    });
};

/**
 * Maneja el cambio de presupuesto
 */
const handleChangeBudget = () => {
    const state = getState();
    
    Swal.fire({
        title: 'Cambiar Presupuesto',
        html: `
            <div class="text-start">
                <p class="text-muted">Presupuesto actual: ${formatCurrency(state.budget)}</p>
                <div class="mb-3">
                    <label class="form-label">Nuevo presupuesto</label>
                    <input type="number" id="new-budget" class="form-control" value="${state.budget}" step="0.01" min="0">
                </div>
            </div>
        `,
        showCancelButton: true,
        confirmButtonColor: '#0d6efd',
        cancelButtonColor: '#6c757d',
        confirmButtonText: 'Guardar',
        cancelButtonText: 'Cancelar',
        preConfirm: () => {
            const budget = document.getElementById('new-budget').value;
            
            if (!budget || budget <= 0) {
                Swal.showValidationMessage('Por favor ingresa un presupuesto válido');
                return false;
            }
            
            return budget;
        }
    }).then((result) => {
        if (result.isConfirmed) {
            saveBudget(result.value);
            updateUI();
            
            Swal.fire({
                icon: 'success',
                title: 'Actualizado',
                text: `Nuevo presupuesto: ${formatCurrency(result.value)}`,
                timer: 2000,
                showConfirmButton: false
            });
        }
    });
};

/**
 * Maneja la exportación a CSV
 */
const handleExport = () => {
    const state = getState();
    
    if (state.expenses.length === 0) {
        Swal.fire({
            icon: 'info',
            title: 'Sin datos',
            text: 'No hay gastos para exportar',
            confirmButtonColor: '#0d6efd'
        });
        return;
    }
    
    const csv = expensesToCSV(state.expenses);
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    
    link.setAttribute('href', url);
    link.setAttribute('download', `gastos_${Date.now()}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    Swal.fire({
        icon: 'success',
        title: 'Exportado',
        text: 'Archivo CSV descargado exitosamente',
        timer: 2000,
        showConfirmButton: false
    });
};

/**
 * Maneja el cambio de tema
 */
const handleThemeToggle = () => {
    const state = getState();
    const newTheme = state.theme === 'light' ? 'dark' : 'light';
    
    document.documentElement.setAttribute('data-theme', newTheme);
    saveTheme(newTheme);
    
    const icon = document.querySelector('#themeToggle i');
    icon.className = newTheme === 'light' ? 'bi bi-moon-fill' : 'bi bi-sun-fill';
};

// ========================================
// ESTADÍSTICAS DETALLADAS
// ========================================

/**
 * Actualiza las estadísticas detalladas
 */
const updateDetailedStats = () => {
    const state = getState();
    
    if (state.expenses.length === 0) {
        return;
    }
    
    updateCategoryBarChart();
    updateTopExpenses();
    updateCategoryBreakdown();
    updateAdditionalMetrics();
};

/**
 * Actualiza el gráfico de barras por categoría
 */
const updateCategoryBarChart = () => {
    const state = getState();
    const categoryData = groupByCategory(state.expenses);
    
    const ctx = document.getElementById('categoryBarChart');
    
    // Destruir gráfico anterior si existe
    if (appState.barChart) {
        appState.barChart.destroy();
    }
    
    const categories = Object.keys(categoryData);
    const amounts = Object.values(categoryData);
    
    const colors = categories.map(cat => {
        const colorMap = {
            'Salud': '#0d6efd',
            'Comida': '#198754',
            'Casa': '#ffc107',
            'Carro': '#0dcaf0',
            'Entretenimiento': '#dc3545',
            'Otros': '#6c757d'
        };
        return colorMap[cat] || '#6c757d';
    });
    
    appState.barChart = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: categories,
            datasets: [{
                label: 'Gasto por Categoría',
                data: amounts,
                backgroundColor: colors,
                borderColor: colors,
                borderWidth: 2
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                legend: {
                    display: false
                },
                tooltip: {
                    callbacks: {
                        label: (context) => `Gasto: ${formatCurrency(context.parsed.y)}`
                    }
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    ticks: {
                        callback: (value) => formatCurrency(value)
                    }
                }
            }
        }
    });
};

/**
 * Actualiza el top 5 de gastos más altos
 */
const updateTopExpenses = () => {
    const state = getState();
    const topExpenses = [...state.expenses]
        .sort((a, b) => parseFloat(b.amount) - parseFloat(a.amount))
        .slice(0, 5);
    
    const container = document.getElementById('topExpensesList');
    
    if (topExpenses.length === 0) {
        container.innerHTML = '<p class="text-muted text-center">No hay gastos registrados</p>';
        return;
    }
    
    container.innerHTML = topExpenses.map((expense, index) => `
        <div class="top-expense-item">
            <div class="d-flex align-items-center flex-grow-1">
                <div class="top-expense-rank">${index + 1}</div>
                <div class="ms-3">
                    <div class="fw-bold">${expense.description}</div>
                    <small class="text-muted">
                        <i class="bi bi-tag"></i> ${expense.category}
                    </small>
                </div>
            </div>
            <div class="text-end">
                <div class="fw-bold text-danger fs-5">${formatCurrency(expense.amount)}</div>
            </div>
        </div>
    `).join('');
};

/**
 * Actualiza el desglose por categoría
 */
const updateCategoryBreakdown = () => {
    const state = getState();
    const categoryData = groupByCategory(state.expenses);
    const totalSpent = calculateTotalSpent(state.expenses);
    
    const container = document.getElementById('categoryBreakdown');
    
    if (Object.keys(categoryData).length === 0) {
        container.innerHTML = '<p class="text-muted text-center">No hay gastos registrados</p>';
        return;
    }
    
    const categoryIcons = {
        'Salud': 'heart-pulse',
        'Comida': 'cup-straw',
        'Casa': 'house',
        'Carro': 'car-front',
        'Entretenimiento': 'controller',
        'Otros': 'three-dots'
    };
    
    const categoryColors = {
        'Salud': '#0d6efd',
        'Comida': '#198754',
        'Casa': '#ffc107',
        'Carro': '#0dcaf0',
        'Entretenimiento': '#dc3545',
        'Otros': '#6c757d'
    };
    
    container.innerHTML = Object.entries(categoryData).map(([category, amount]) => {
        const percentage = (amount / totalSpent) * 100;
        const icon = categoryIcons[category] || 'three-dots';
        const color = categoryColors[category] || '#6c757d';
        
        return `
            <div class="category-stat-item">
                <div class="category-stat-icon" style="background-color: ${color}20; color: ${color}">
                    <i class="bi bi-${icon}"></i>
                </div>
                <div class="category-stat-info">
                    <div class="d-flex justify-content-between mb-1">
                        <span class="fw-bold">${category}</span>
                        <span class="text-muted">${percentage.toFixed(1)}%</span>
                    </div>
                    <div class="d-flex justify-content-between mb-2">
                        <span class="text-muted small">Total gastado</span>
                        <span class="fw-bold">${formatCurrency(amount)}</span>
                    </div>
                    <div class="category-stat-bar">
                        <div class="category-stat-bar-fill" 
                             style="width: ${percentage}%; background-color: ${color}">
                        </div>
                    </div>
                </div>
            </div>
        `;
    }).join('');
};

/**
 * Actualiza las métricas adicionales
 */
const updateAdditionalMetrics = () => {
    const state = getState();
    const totalSpent = calculateTotalSpent(state.expenses);
    const available = calculateAvailable(state.budget, totalSpent);
    
    // Porcentaje gastado
    const percentSpent = state.budget > 0 ? (totalSpent / state.budget) * 100 : 0;
    document.getElementById('percentSpent').textContent = `${percentSpent.toFixed(1)}%`;
    
    // Ahorro potencial (lo que queda disponible)
    document.getElementById('potentialSavings').textContent = formatCurrency(Math.max(available, 0));
    
    // Gasto diario promedio (asumiendo 30 días)
    const dailyAverage = totalSpent / 30;
    document.getElementById('dailyAverage').textContent = formatCurrency(dailyAverage);
    
    // Categoría principal
    const categoryData = groupByCategory(state.expenses);
    const topCategory = Object.entries(categoryData)
        .sort((a, b) => b[1] - a[1])[0];
    
    document.getElementById('topCategory').textContent = topCategory ? topCategory[0] : 'N/A';
};

/**
 * Muestra el panel de estadísticas detalladas
 */
const handleViewDetailedStats = () => {
    const state = getState();
    
    if (state.expenses.length === 0) {
        Swal.fire({
            icon: 'info',
            title: 'Sin datos',
            text: 'Agrega gastos para ver estadísticas detalladas',
            confirmButtonColor: '#0d6efd'
        });
        return;
    }
    
    const panel = document.getElementById('detailedStatsPanel');
    panel.classList.remove('d-none');
    
    // Scroll suave al panel
    panel.scrollIntoView({ behavior: 'smooth', block: 'start' });
    
    // Actualizar estadísticas
    updateDetailedStats();
};

/**
 * Cierra el panel de estadísticas detalladas
 */
const handleCloseDetailedStats = () => {
    const panel = document.getElementById('detailedStatsPanel');
    panel.classList.add('d-none');
};

// ========================================
// INICIALIZACIÓN
// ========================================

/**
 * Inicializa la aplicación
 */
const init = () => {
    const state = getState();
    
    // Aplicar tema guardado
    document.documentElement.setAttribute('data-theme', state.theme);
    const themeIcon = document.querySelector('#themeToggle i');
    themeIcon.className = state.theme === 'light' ? 'bi bi-moon-fill' : 'bi bi-sun-fill';
    
    // Verificar si hay presupuesto configurado
    if (state.budget > 0) {
        document.getElementById('budgetSetup').classList.add('d-none');
        document.getElementById('mainApp').classList.remove('d-none');
        updateUI();
    }
    
    // Event Listeners
    document.getElementById('startBtn').addEventListener('click', handleStart);
    document.getElementById('expenseForm').addEventListener('submit', handleFormSubmit);
    document.getElementById('resetBtn').addEventListener('click', handleReset);
    document.getElementById('changeBudgetBtn').addEventListener('click', handleChangeBudget);
    document.getElementById('exportBtn').addEventListener('click', handleExport);
    document.getElementById('themeToggle').addEventListener('click', handleThemeToggle);
    document.getElementById('searchInput').addEventListener('input', handleSearch);
    document.getElementById('viewDetailedStatsBtn').addEventListener('click', handleViewDetailedStats);
    document.getElementById('closeDetailedStatsBtn').addEventListener('click', handleCloseDetailedStats);
    
    // Event listeners para botones de categoría
    document.querySelectorAll('.category-btn').forEach(btn => {
        btn.addEventListener('click', handleCategorySelect);
    });
    
    // Event listeners para botones de filtro
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', handleFilter);
    });
    
    // Validación en tiempo real
    const amountInput = document.getElementById('amount');
    const descriptionInput = document.getElementById('description');
    
    amountInput.addEventListener('input', () => {
        if (amountInput.value && parseFloat(amountInput.value) > 0) {
            amountInput.classList.remove('is-invalid');
            amountInput.classList.add('is-valid');
        } else {
            amountInput.classList.remove('is-valid');
        }
    });
    
    descriptionInput.addEventListener('input', () => {
        if (descriptionInput.value.trim()) {
            descriptionInput.classList.remove('is-invalid');
            descriptionInput.classList.add('is-valid');
        } else {
            descriptionInput.classList.remove('is-valid');
        }
    });
};

// Inicializar cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', init);
