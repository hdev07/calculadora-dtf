// Función principal de cálculo
function calcular() {
    // ===== CALCULAR COSTOS DE ENVÍO =====
    
    // Envío de playeras
    let costoEnvioPorPlayera = 0;
    const compraMayoreo = document.getElementById('compra-mayoreo').checked;
    
    if (compraMayoreo) {
        const cantidadMayoreo = parseFloat(document.getElementById('cantidad-mayoreo').value) || 1;
        const pagoEnvioPlayeras = document.getElementById('pago-envio-playeras').checked;
        
        if (pagoEnvioPlayeras) {
            const costoEnvioPlayeras = parseFloat(document.getElementById('costo-envio-playeras').value) || 0;
            costoEnvioPorPlayera = costoEnvioPlayeras / cantidadMayoreo;
            document.getElementById('costo-envio-unitario-playera').textContent = formatMoney(costoEnvioPorPlayera);
        } else {
            document.getElementById('costo-envio-unitario-playera').textContent = '$0.00';
        }
    }
    
    // Envío de DTF
    let costoEnvioPorMetroDTF = 0;
    const pagoEnvioDTF = document.getElementById('pago-envio-dtf').checked;
    
    if (pagoEnvioDTF) {
        const metrosDTFComprados = parseFloat(document.getElementById('metros-dtf-comprados').value) || 1;
        const costoEnvioDTF = parseFloat(document.getElementById('costo-envio-dtf').value) || 0;
        costoEnvioPorMetroDTF = costoEnvioDTF / metrosDTFComprados;
        document.getElementById('costo-envio-unitario-dtf').textContent = formatMoney(costoEnvioPorMetroDTF);
    } else {
        document.getElementById('costo-envio-unitario-dtf').textContent = '$0.00';
    }
    
    // Calcular costo final de prenda (base + envío)
    const costoPrendaBase = parseFloat(document.getElementById('costo-prenda').value) || 0;
    const costoPrendaFinal = costoPrendaBase + costoEnvioPorPlayera;
    document.getElementById('costo-prenda-final').textContent = formatMoney(costoPrendaFinal);
    
    // ===== CALCULAR COSTO DE PELÍCULA DTF POR UBICACIÓN =====
    const precioMetroDTF = parseFloat(document.getElementById('precio-metro-dtf').value) || 0;
    const precioMetroDTFConEnvio = precioMetroDTF + costoEnvioPorMetroDTF;
    const precioPorCmLineal = precioMetroDTFConEnvio / 100;
    
    let costoPeliculaTotal = 0;
    
    // Diseño Frontal
    const tieneFrontal = document.getElementById('tiene-diseno-frontal').checked;
    if (tieneFrontal) {
        const altoFrontal = parseFloat(document.getElementById('alto-frontal').value) || 0;
        const costoFrontal = precioPorCmLineal * altoFrontal;
        document.getElementById('costo-frontal').textContent = formatMoney(costoFrontal);
        costoPeliculaTotal += costoFrontal;
    } else {
        document.getElementById('costo-frontal').textContent = '$0.00';
    }
    
    // Diseño Trasero
    const tieneTrasero = document.getElementById('tiene-diseno-trasero').checked;
    if (tieneTrasero) {
        const altoTrasero = parseFloat(document.getElementById('alto-trasero').value) || 0;
        const costoTrasero = precioPorCmLineal * altoTrasero;
        document.getElementById('costo-trasero').textContent = formatMoney(costoTrasero);
        costoPeliculaTotal += costoTrasero;
    } else {
        document.getElementById('costo-trasero').textContent = '$0.00';
    }
    
    // Diseño Manga Izquierda
    const tieneMangaIzq = document.getElementById('tiene-diseno-manga-izq').checked;
    if (tieneMangaIzq) {
        const altoMangaIzq = parseFloat(document.getElementById('alto-manga-izq').value) || 0;
        const costoMangaIzq = precioPorCmLineal * altoMangaIzq;
        document.getElementById('costo-manga-izq').textContent = formatMoney(costoMangaIzq);
        costoPeliculaTotal += costoMangaIzq;
    } else {
        document.getElementById('costo-manga-izq').textContent = '$0.00';
    }
    
    // Diseño Manga Derecha
    const tieneMangaDer = document.getElementById('tiene-diseno-manga-der').checked;
    if (tieneMangaDer) {
        const altoMangaDer = parseFloat(document.getElementById('alto-manga-der').value) || 0;
        const costoMangaDer = precioPorCmLineal * altoMangaDer;
        document.getElementById('costo-manga-der').textContent = formatMoney(costoMangaDer);
        costoPeliculaTotal += costoMangaDer;
    } else {
        document.getElementById('costo-manga-der').textContent = '$0.00';
    }
    
    // Mostrar el costo total de película
    document.getElementById('costo-pelicula-calculado').textContent = formatMoney(costoPeliculaTotal);
    
    // ===== CALCULAR COSTO TOTAL DE IMPRESIÓN DTF =====
    const costoImpresionTotal = costoPeliculaTotal;
    
    // Mostrar total de impresión DTF
    document.getElementById('costo-impresion-total').textContent = formatMoney(costoImpresionTotal);
    
    // ===== OBTENER VALORES DE COSTOS VARIABLES =====
    const costoPrenda = costoPrendaFinal; // Usar el costo final con envío incluido
    const costoImpresion = costoImpresionTotal; // Usar el total calculado de DTF
    const costoEmpaque = parseFloat(document.getElementById('costo-empaque').value) || 0;
    const costoManoObra = parseFloat(document.getElementById('costo-mano-obra').value) || 0;
    const costoOtros = parseFloat(document.getElementById('costo-otros').value) || 0;
    const merma = parseFloat(document.getElementById('merma').value) || 0;

    // Obtener costos fijos
    const costosFijosMensuales = parseFloat(document.getElementById('costos-fijos-total').value) || 0;
    const unidadesEsperadas = parseFloat(document.getElementById('unidades-esperadas').value) || 1;

    // Obtener margen
    const margenObjetivo = parseFloat(document.getElementById('margen-objetivo').value) || 0;

    // ===== CÁLCULOS SEGÚN LAS FÓRMULAS =====

    // 1. Costo Variable Unitario (CVU)
    const CVU = costoPrenda + costoImpresion + costoEmpaque + costoManoObra + costoOtros;

    // 2. CVU Ajustado por Merma
    const CVU_ajustado = CVU / (1 - (merma / 100));

    // 3. Costo Fijo Unitario (CFU)
    const CFU = costosFijosMensuales / unidadesEsperadas;

    // 4. Costo Total Unitario (CTU)
    const CTU = CVU_ajustado + CFU;

    // 5. Precio de venta
    // Precio = CTU / (1 – margen_objetivo)
    const denominador = 1 - (margenObjetivo / 100);
    let precioVenta = 0;
    
    if (denominador > 0) {
        precioVenta = CTU / denominador;
    } else {
        alert('⚠️ Error: El margen es demasiado alto (debe ser menor a 100%).');
        return;
    }

    // 6. Utilidad por unidad
    const utilidadUnitaria = precioVenta - CTU;

    // 7. Margen real (%)
    const margenReal = (utilidadUnitaria / precioVenta) * 100;

    // 8. Punto de equilibrio (unidades/mes)
    let puntoEquilibrio = 0;
    if (utilidadUnitaria > 0) {
        puntoEquilibrio = Math.ceil(costosFijosMensuales / utilidadUnitaria);
    } else {
        puntoEquilibrio = '∞ (No rentable)';
    }

    // ===== MOSTRAR RESULTADOS =====
    document.getElementById('cvu').textContent = formatMoney(CVU);
    document.getElementById('cvu-ajustado').textContent = formatMoney(CVU_ajustado);
    document.getElementById('cfu').textContent = formatMoney(CFU);
    document.getElementById('ctu').textContent = formatMoney(CTU);
    document.getElementById('precio-venta').textContent = formatMoney(precioVenta);
    document.getElementById('utilidad-unitaria').textContent = formatMoney(utilidadUnitaria);
    document.getElementById('margen-real').textContent = formatPercent(margenReal);
    document.getElementById('punto-equilibrio').textContent = typeof puntoEquilibrio === 'number' 
        ? puntoEquilibrio + ' unidades' 
        : puntoEquilibrio;

    // ===== GENERAR TABLA DE VOLUMEN =====
    generarTablaVolumen(precioVenta, CTU);
}

// Función para generar la tabla de descuentos por volumen
function generarTablaVolumen(precioBase, CTU) {
    const tableBody = document.getElementById('volume-table-body');
    tableBody.innerHTML = '';

    // Obtener valores de volumen y descuentos
    const volumenes = [];
    for (let i = 1; i <= 4; i++) {
        const cantidad = parseInt(document.getElementById(`vol-${i}-qty`).value) || 0;
        const descuento = parseFloat(document.getElementById(`vol-${i}-desc`).value) || 0;
        if (cantidad > 0) {
            volumenes.push({ cantidad, descuento });
        }
    }

    // Ordenar por cantidad
    volumenes.sort((a, b) => a.cantidad - b.cantidad);

    // Generar filas
    volumenes.forEach(vol => {
        const precioUnitarioConDescuento = precioBase * (1 - (vol.descuento / 100));
        const total = precioUnitarioConDescuento * vol.cantidad;
        
        // Calcular utilidad sin comisiones ni IVA
        const utilidadPorUnidad = precioUnitarioConDescuento - CTU;
        const utilidadTotal = utilidadPorUnidad * vol.cantidad;

        const row = document.createElement('tr');
        row.innerHTML = `
            <td><strong>${vol.cantidad} uds</strong></td>
            <td>${vol.descuento}%</td>
            <td>${formatMoney(precioUnitarioConDescuento)}</td>
            <td><strong>${formatMoney(total)}</strong></td>
            <td style="color: ${utilidadTotal > 0 ? '#047857' : '#dc2626'}">
                <strong>${formatMoney(utilidadTotal)}</strong>
            </td>
        `;
        tableBody.appendChild(row);
    });
}

// Función para formatear dinero
function formatMoney(value) {
    return new Intl.NumberFormat('es-MX', {
        style: 'currency',
        currency: 'MXN',
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    }).format(value);
}

// Función para formatear porcentajes
function formatPercent(value) {
    return value.toFixed(1) + '%';
}

// Función para mostrar/ocultar secciones de diseño
function toggleDiseno(checkboxId, inputsId) {
    const checkbox = document.getElementById(checkboxId);
    const inputs = document.getElementById(inputsId);
    
    if (checkbox.checked) {
        inputs.style.display = 'block';
    } else {
        inputs.style.display = 'none';
    }
    
    calcular();
}

// Calcular automáticamente cuando cambian los inputs
document.addEventListener('DOMContentLoaded', function() {
    // Obtener todos los inputs
    const inputs = document.querySelectorAll('input[type="number"]');
    
    // Agregar event listeners a inputs numéricos
    inputs.forEach(input => {
        input.addEventListener('input', calcular);
    });
    
    // Agregar event listeners a checkboxes
    document.getElementById('tiene-diseno-frontal').addEventListener('change', function() {
        toggleDiseno('tiene-diseno-frontal', 'inputs-frontal');
    });
    
    document.getElementById('tiene-diseno-trasero').addEventListener('change', function() {
        toggleDiseno('tiene-diseno-trasero', 'inputs-trasero');
    });
    
    document.getElementById('tiene-diseno-manga-izq').addEventListener('change', function() {
        toggleDiseno('tiene-diseno-manga-izq', 'inputs-manga-izq');
    });
    
    document.getElementById('tiene-diseno-manga-der').addEventListener('change', function() {
        toggleDiseno('tiene-diseno-manga-der', 'inputs-manga-der');
    });
    
    // Event listeners para mayoreo y envíos
    document.getElementById('compra-mayoreo').addEventListener('change', function() {
        toggleDiseno('compra-mayoreo', 'inputs-mayoreo');
    });
    
    document.getElementById('pago-envio-playeras').addEventListener('change', function() {
        toggleDiseno('pago-envio-playeras', 'inputs-envio-playeras');
    });
    
    document.getElementById('pago-envio-dtf').addEventListener('change', function() {
        toggleDiseno('pago-envio-dtf', 'inputs-envio-dtf');
    });

    // Calcular al cargar la página
    calcular();
});

// Atajos de teclado
document.addEventListener('keydown', function(e) {
    // Ctrl/Cmd + Enter para calcular
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
        calcular();
    }
});

// Función para exportar resultados (bonus)
function exportarResultados() {
    const resultados = {
        fecha: new Date().toLocaleDateString('es-MX'),
        costos: {
            cvu: document.getElementById('cvu').textContent,
            cvu_ajustado: document.getElementById('cvu-ajustado').textContent,
            cfu: document.getElementById('cfu').textContent,
            ctu: document.getElementById('ctu').textContent
        },
        precios: {
            sin_iva: document.getElementById('precio-sin-iva').textContent,
            iva: document.getElementById('iva-unidad').textContent,
            con_iva: document.getElementById('precio-con-iva').textContent
        },
        utilidad: document.getElementById('utilidad-unitaria').textContent,
        punto_equilibrio: document.getElementById('punto-equilibrio').textContent
    };

    console.log('Resultados:', resultados);
    alert('📊 Resultados calculados. Revisa la consola del navegador para más detalles.');
}

// Validación de inputs
document.querySelectorAll('input[type="number"]').forEach(input => {
    input.addEventListener('input', function() {
        if (this.value < 0) {
            this.value = 0;
        }
    });
});

