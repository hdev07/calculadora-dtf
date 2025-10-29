# 💰 Calculadora de Costos DTF - Versión Compacta

Una aplicación web profesional para calcular precios, márgenes y punto de equilibrio en tu negocio de playeras personalizadas con impresión DTF.

## 🚀 Características Principales

### 🎨 **NUEVO: Diseño de 3 Columnas Sin Scroll**
- ✅ **Todo visible de un vistazo** - Sin necesidad de hacer scroll
- ✅ **Diseño compacto y eficiente** - Organizado en 3 columnas responsivas
- ✅ **Interfaz optimizada** para trabajar más rápido
- ✅ **Cálculos en tiempo real** - Sin botones, actualización automática

### 📦 **NUEVO: Cálculo de Envíos**
- ✅ **Envío de playeras en mayoreo** - Distribuye el costo entre todas las unidades
- ✅ **Envío de material DTF** - Prorratea el costo por metro lineal
- ✅ **Costo final automático** - Incluye envío en el precio de prenda

### 🎨 Impresión DTF Avanzada
- ✅ **Múltiples ubicaciones** por playera:
  - 🔵 Diseño frontal
  - 🔴 Diseño trasero  
  - 🟡 Manga izquierda
  - 🟢 Manga derecha
- ✅ **Cálculo por dimensiones** (ancho × alto en cm)
- ✅ **Costo automático de película** basado en metros lineales
- ✅ **Activación selectiva** - Solo activa los diseños que necesites

### 💼 Gestión Completa de Costos
- ✅ **Cálculo de costos variables** (prenda, impresión, empaque, mano de obra)
- ✅ **Ajuste automático por merma**
- ✅ **Prorrateo de costos fijos mensuales**
- ✅ **Margen de utilidad personalizable**

### 📊 Análisis y Reportes
- ✅ **Punto de equilibrio** (unidades necesarias mensuales)
- ✅ **Tabla de precios por volumen** con descuentos configurables
- ✅ **Utilidad real** después de costos
- ✅ **Comparativa de escenarios** (12/24/50/100 piezas)

### 🎯 Diseño y UX
- ✅ **Diseño de 3 columnas** sin scroll
- ✅ **Interfaz moderna y profesional** con gradientes
- ✅ **Diseño responsivo** - 3 columnas (PC) → 2 columnas (tablet) → 1 columna (móvil)
- ✅ **Cálculo instantáneo** - Sin necesidad de botones
- ✅ **Detalles colapsables** para ahorrar espacio
- ✅ **Animaciones suaves** y feedback visual

## 📋 Cómo Usar

### 1. Abrir la Calculadora

Simplemente abre el archivo `index.html` en tu navegador web favorito (Chrome, Firefox, Edge, Safari, etc.).

**Opción 1: Doble clic**
- Haz doble clic en el archivo `index.html`

**Opción 2: Desde el navegador**
- Abre tu navegador
- Presiona `Ctrl + O` (Windows/Linux) o `Cmd + O` (Mac)
- Selecciona el archivo `index.html`

### 2. Completar los Datos

La calculadora está organizada en **3 columnas claras**:

---

## 📐 COLUMNA 1: Prenda Base y Costos

### 👕 Prenda Base
- **Costo de la prenda**: Precio base sin estampar (ej: $80)

#### 📦 ¿Compraste playeras en mayoreo?
Si compraste un lote de playeras, activa esta opción:
- **Cantidad total**: Número de playeras compradas (ej: 100)
- **¿Pagaste envío?**: Si aplica
  - **Costo del envío**: Monto total del envío
  - 💰 **Costo por playera**: Se calcula automáticamente

#### 🚚 ¿Pagaste envío del material DTF?
Si compraste película DTF y pagaste envío:
- **Metros de DTF comprados**: Total de metros (ej: 10)
- **Costo del envío**: Monto total
- 💰 **Costo por metro**: Se calcula automáticamente

**💰 Costo final por prenda**: Incluye envío prorrateado

### 📦 Otros Costos
- **Empaque**: Bolsas, etiquetas, hang tags (ej: $5)
- **Mano de obra**: Tiempo × costo por hora (ej: $10)
- **Otros consumibles**: Materiales adicionales (ej: $3)
- **Merma (%)**: Porcentaje de pérdida/desperdicio (típico: 3%)

### 🏢 Costos Fijos y Margen
- **Costos fijos/mes**: Renta + luz + sueldos + depreciación (ej: $15,000)
- **Unidades/mes**: Producción mensual esperada (ej: 300)
- **Margen (%)**: Tu utilidad objetivo
  - Mayorista: 20-25%
  - Estándar: 30-40%
  - Premium: 50-60%

---

## 🎨 COLUMNA 2: Impresión DTF

### Configuración General
- **Precio/metro**: Precio del rollo DTF por metro lineal (ej: $200)
- **Ancho rollo**: Ancho del rollo en cm (típico: 30cm o 60cm)

### Diseños por Ubicación

Activa solo los diseños que lleva tu playera:

#### 🔵 Diseño Frontal
- **Ancho (cm)**: Medida horizontal del diseño (ej: 20)
- **Alto (cm)**: Medida vertical del diseño (ej: 25)
- 💰 **Costo**: Calculado automáticamente

#### 🔴 Diseño Trasero
- **Ancho (cm)**: Medida horizontal (ej: 28)
- **Alto (cm)**: Medida vertical (ej: 35)
- 💰 **Costo**: Calculado automáticamente

#### 🟡 Manga Izquierda
- **Ancho (cm)**: Medida horizontal (ej: 8)
- **Alto (cm)**: Medida vertical (ej: 10)
- 💰 **Costo**: Calculado automáticamente

#### 🟢 Manga Derecha
- **Ancho (cm)**: Medida horizontal (ej: 8)
- **Alto (cm)**: Medida vertical (ej: 10)
- 💰 **Costo**: Calculado automáticamente

**💰 TOTAL Película**: Suma de todas las ubicaciones
**✨ TOTAL COSTO DTF**: Costo total de impresión

---

## 💵 COLUMNA 3: Resultados y Tabla

### Resultados Principales
Los resultados se muestran en tiempo real:

- **CTU (Costo Total Unitario)**: Lo mínimo que te cuesta producir
- **Precio de Venta**: Precio sugerido incluyendo tu margen
- **Utilidad**: Tu ganancia por unidad
- **Punto de Equilibrio**: Unidades que debes vender al mes

### 📊 Ver detalles (colapsable)
- **CVU**: Costo Variable Unitario
- **CVU Ajustado**: CVU considerando merma
- **CFU**: Costo Fijo Unitario
- **Margen Real**: Porcentaje de ganancia real

### 📊 Precios por Volumen
Define hasta 4 niveles de descuento:
- **12 uds** → 0% descuento
- **24 uds** → 10% descuento
- **50 uds** → 15% descuento
- **100 uds** → 20% descuento

La tabla muestra automáticamente:
- Cantidad
- Descuento
- Precio unitario
- Total
- Utilidad total

---

## 🧮 Fórmulas Utilizadas

```
1. Costo película por ubicación = (precio_metro / 100) × alto_diseño_cm

2. CVU = prenda_con_envío + impresión_DTF + empaque + MO + otros

3. CVU_ajustado = CVU / (1 – merma%)

4. CFU = costos_fijos_mensuales / unidades_mensuales_esperadas

5. CTU = CVU_ajustado + CFU

6. Precio_venta = CTU / (1 – margen%)

7. Utilidad = Precio_venta – CTU

8. Punto_Equilibrio = costos_fijos_mensuales / Utilidad
```

## 🎨 Ejemplo Práctico Completo

### Playera con Diseño Frontal

**Prenda Base:**
- Costo prenda: $80
- Compra mayoreo: 100 piezas
- Envío playeras: $500 → $5 por pieza
- **Costo final prenda: $85**

**Impresión DTF:**
- Precio metro: $200
- Ancho rollo: 60cm
- Diseño frontal: 20cm × 25cm
- Costo por cm: $200/100 = $2/cm
- Costo película frontal: $2 × 25cm = $50
- **Total DTF: $50**

**Otros Costos:**
- Empaque: $5
- Mano de obra: $10
- Otros: $3
- Merma: 3%
- **CVU: $85 + $50 + $5 + $10 + $3 = $153**
- **CVU ajustado: $153 / 0.97 = $157.73**

**Costos Fijos:**
- Fijos/mes: $15,000
- Unidades/mes: 300
- **CFU: $50**

**Resultado:**
- **CTU: $207.73**
- Margen: 35%
- **Precio venta: $319.58**
- **Utilidad: $111.85 por playera** ✨

### Pedido Mayorista (50 piezas con 15% descuento)
- Precio unitario: $319.58 × 85% = $271.64
- Total: $13,582
- **Utilidad total: $3,181.50** 💰

## 💡 Consejos de Uso

### Para Calcular Envíos
1. **Mayoreo de playeras**: Divide el envío entre TODAS las piezas compradas
2. **Material DTF**: Divide el envío entre los metros totales comprados
3. **Actualización automática**: Los costos se ajustan al instante

### Para Diseños DTF
1. **Mide en centímetros**: Usa el alto del diseño (consume película)
2. **Activa solo lo necesario**: No todos los diseños necesitan 4 ubicaciones
3. **Optimiza costos**: Diseños más pequeños = menor costo

### Para Optimizar
- 📈 **Aumenta volumen**: Más unidades = menor CFU
- 🎯 **Ajusta diseños**: Diseños eficientes reducen costos
- 📦 **Compra en mayoreo**: El envío se diluye entre más piezas
- 💰 **Revisa márgenes**: 30-40% es típico para DTF

### Errores Comunes
- ❌ No incluir costos de envío
- ❌ Olvidar que el alto del diseño consume película
- ❌ No considerar todos los costos fijos
- ❌ Activar diseños que no llevas

## 📱 Compatibilidad

### Resoluciones
- **1400px+**: 3 columnas (óptimo, sin scroll)
- **900px-1400px**: 2 columnas (tablet)
- **<900px**: 1 columna (móvil)

### Navegadores
- ✅ Chrome
- ✅ Firefox
- ✅ Safari
- ✅ Edge

## 🔧 Instalación

No requiere instalación. Solo necesitas:
1. Los tres archivos en la misma carpeta:
   - `index.html`
   - `styles.css`
   - `script.js`
2. Un navegador web

## 🚀 Uso Avanzado

### Cálculo Automático
La calculadora se actualiza **instantáneamente** cuando cambias cualquier valor. No hay botón de "Calcular".

### Detalles Colapsables
Haz clic en "📊 Ver detalles" para mostrar/ocultar información adicional de costos.

### Optimización de Espacio
- Fuentes y espaciados optimizados
- Tarjetas compactas
- Sin desperdicio de espacio vertical

## ❓ Preguntas Frecuentes

**¿Cómo calculo el costo de película DTF?**
Solo ingresa el alto del diseño en cm. El costo se calcula: (precio_metro ÷ 100) × alto_cm

**¿Puedo tener diseños en todas las ubicaciones?**
Sí, activa las que necesites. Cada una suma su costo al total.

**¿Cómo distribuyo el envío de playeras?**
Divide el costo total de envío entre todas las piezas que compraste.

**¿El ancho del diseño afecta el costo?**
No directamente. El consumo de película es por el alto (metros lineales).

**¿Funciona sin internet?**
Sí, 100% offline una vez descargada.

**¿Puedo modificarla?**
Sí, todos los archivos son código abierto y editables.

## 📊 Interpretación de Resultados

### Si tu utilidad es baja 📉
- Tus costos son altos o tu margen bajo
- Opciones: optimizar diseños, aumentar volumen, ajustar precio

### Si tu punto de equilibrio es alto 📈
- Necesitas vender muchas para cubrir fijos
- Considera: reducir fijos o aumentar margen

### Si el precio final parece alto 💰
- Verifica que incluiste todos los costos reales
- El DTF tiene calidad premium, no compitas solo en precio
- Compara con productos similares en calidad

## 🎯 Próximos Pasos

1. **Valida costos reales**: Prueba con pedidos pequeños
2. **Optimiza diseños**: Encuentra el tamaño ideal precio/impacto
3. **Define tu nicho**: ¿Valor premium o volumen?
4. **Usa descuentos**: Incentiva compras mayoristas

## 📞 Soporte

Si tienes dudas sobre:
- **Cálculo DTF**: Revisa la sección "Impresión DTF"
- **Envíos**: Ve "Para Calcular Envíos"
- **Fórmulas**: Revisa "Fórmulas Utilizadas"
- **Optimización**: Lee "Consejos de Uso"

## 📄 Licencia

Libre para uso personal y comercial.

---

**¡Éxito con tu negocio de playeras DTF! 🚀👕**

**Versión Compacta 3.0** - Diseño optimizado sin scroll, cálculo de envíos y múltiples ubicaciones
