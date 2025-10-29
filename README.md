# 💰 Calculadora de Costos para Playeras - Versión PRO

Una aplicación web profesional para calcular precios, márgenes y punto de equilibrio en tu negocio de playeras personalizadas.

## 🚀 Características Principales

### 🎨 **NUEVO: Calculadora DTF por Dimensiones**
- ✅ **Cálculo automático** del costo de película DTF basado en dimensiones reales
- ✅ Ingresa: precio del metro + tamaño del diseño (cm × cm)
- ✅ Obtén: costo exacto de película, tinta, adhesivo y energía
- ✅ **Visualización en tiempo real** del costo total DTF

### 💼 Gestión Completa de Costos
- ✅ **Estructura profesional** en 6 pasos numerados
- ✅ **Cálculo de costos variables** (prenda, impresión, empaque, mano de obra, consumibles)
- ✅ **Ajuste automático por merma**
- ✅ **Prorrateo de costos fijos mensuales**
- ✅ **Incluye comisiones** de pasarela y marketplace
- ✅ **Cálculo de IVA** automático (configurable)
- ✅ **Margen de utilidad personalizable**

### 📊 Análisis y Reportes
- ✅ **Punto de equilibrio** (unidades necesarias mensuales)
- ✅ **Tabla de precios por volumen** con descuentos configurables
- ✅ **Utilidad real** después de comisiones e impuestos
- ✅ **Comparativa de escenarios** (12/24/50/100 piezas)

### 🎯 Diseño y UX
- ✅ **Interfaz moderna y profesional** con gradientes
- ✅ **Diseño responsivo** (PC, tablet, celular)
- ✅ **Cálculo en tiempo real** (sin necesidad de presionar botón)
- ✅ **Animaciones suaves** y feedback visual
- ✅ **Secciones destacadas** para información importante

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

La calculadora está organizada en **6 pasos claros**:

#### 👕 1. Prenda Base
- **Costo de la prenda sin estampar** (ej: $50)

#### 🎨 2. Cálculo de Impresión DTF ⭐ NUEVO
**Película DTF** (cálculo automático por dimensiones):
- **Precio por metro lineal**: Lo que pagas por metro de rollo (ej: $120)
- **Ancho del rollo**: 30cm o 60cm típicamente
- **Ancho del diseño**: Medida en cm de tu estampado
- **Alto del diseño**: Medida en cm de tu estampado
- 💰 **Costo automático**: La calculadora muestra el costo exacto

**Tinta y Adhesivo**:
- Costo de tinta CMYK por diseño
- Costo de polvo adhesivo (hot melt)

**Otros Costos DTF**:
- Energía (plancha/horno)
- Papel siliconado/protector

✨ **Total Impresión DTF**: Se calcula y muestra automáticamente

#### 📦 3. Otros Costos Variables
- **Empaque y etiquetas**: Bolsas, hang tags, stickers (ej: $5)
- **Mano de obra directa**: Tiempo × costo por hora (ej: $10)
- **Otros consumibles**: Materiales adicionales (ej: $3)
- **Merma (%)**: Porcentaje de pérdida/desperdicio (típico: 2-5%)

#### 🏢 4. Costos Fijos Mensuales
Gastos que pagas independientemente de cuánto produzcas:
- **Total costos fijos mensuales**: Suma de renta + luz + internet + sueldos + depreciación + software
- **Unidades mensuales esperadas**: Cuántas playeras planeas vender al mes

💡 *Tip: Si vendes más unidades, tu costo fijo unitario baja automáticamente*

#### 💳 5. Comisiones y Cargos por Venta
Porcentajes que te cobran por cada venta:
- **Pasarela de pago**: Stripe (3.6%), PayPal (4.4%), Mercado Pago (3.6-5.9%), Clip (3.5%)
- **Marketplace/Plataforma**: Mercado Libre (11-16%), Amazon (15%), Etsy (6.5%), Propia (0%)

#### 📊 6. Impuestos y Márgenes
Tu configuración fiscal y de ganancia:
- **Tasa de IVA**: México 16% | RIF/RESICO 0%
- **Margen objetivo**: Mayorista 20-25% | Estándar 30-40% | Premium 50-60%

### 3. Ver Resultados

La calculadora te mostrará automáticamente:

#### 📋 Resumen de Costos
- Costo Variable Unitario (CVU)
- CVU Ajustado por Merma
- Costo Fijo Unitario (CFU)
- **Costo Total Unitario (CTU)** ← Lo mínimo que te cuesta producir

#### 💵 Precio Sugerido
- Comisiones totales
- **Precio sin IVA** ← Precio base
- IVA por unidad
- **Precio Final con IVA** ← Lo que cobras al cliente
- **Utilidad por Unidad** ← Tu ganancia real

#### ⚖️ Punto de Equilibrio
- **Unidades necesarias al mes** ← Cuántas debes vender para no perder

#### 📊 Tabla de Precios por Volumen
Configura descuentos para diferentes cantidades y ve:
- Precio unitario con descuento
- Total con IVA
- Utilidad total por ese volumen

## 🧮 Fórmulas Utilizadas

La calculadora implementa las siguientes fórmulas profesionales:

```
1. CVU = prenda + impresión + empaque + MO + otros

2. CVU_ajustado = CVU / (1 – merma%)

3. CFU = costos_fijos_mensuales / unidades_mensuales_esperadas

4. CTU = CVU_ajustado + CFU

5. Comisiones = pasarela% + marketplace%

6. Precio_sin_IVA = CTU / (1 – margen% – comisiones%)

7. IVA = Precio_sin_IVA × tasa_IVA%

8. Precio_con_IVA = Precio_sin_IVA + IVA

9. Utilidad = (Precio_sin_IVA × (1 – comisiones%)) – CTU

10. Punto_Equilibrio = costos_fijos_mensuales / Utilidad
```

## 💡 Consejos de Uso

### Para Empezar
1. **Sé realista con los costos**: Incluye TODO (hasta la luz que gastas)
2. **Ajusta la merma**: Empieza con 3% y ajusta según tu experiencia
3. **Unidades esperadas**: Mejor ser conservador al inicio

### Para Optimizar
- 📈 **Aumenta volumen**: Más unidades = menor costo fijo unitario
- 🎯 **Encuentra tu punto óptimo**: Equilibrio entre precio y utilidad
- 📊 **Usa la tabla de volumen**: Incentiva compras mayoristas
- 💰 **Revisa márgenes**: 30-40% es típico, pero depende de tu nicho

### Errores Comunes
- ❌ No incluir todos los costos fijos
- ❌ Olvidar las comisiones de pago
- ❌ No considerar la merma
- ❌ Poner márgenes muy bajos o muy altos

## 🎨 Ejemplos Prácticos

### Ejemplo 1: Playera Básica con DTF
```
Prenda base: $50
Impresión DTF: $25
Empaque: $5
Mano de obra: $10
Otros: $3
Merma: 3%
→ CVU Ajustado: $95.88

Costos fijos: $15,000/mes
Unidades esperadas: 300
→ CFU: $50

→ CTU: $145.88

Comisiones: 3.6%
Margen: 35%
→ Precio sin IVA: $237.28
→ Precio con IVA: $275.25
→ Utilidad: $82.83 por playera
```

### Ejemplo 2: Pedido Mayorista (50 piezas con 15% descuento)
```
Precio unitario: $275.25 × (1 - 15%) = $233.96
Total: $233.96 × 50 = $11,698
Utilidad total: $3,532.50
```

## 📱 Compatibilidad

- ✅ Chrome
- ✅ Firefox
- ✅ Safari
- ✅ Edge
- ✅ Responsive (funciona en celular, tablet y escritorio)

## 🔧 Instalación

No requiere instalación. Solo necesitas:
1. Los tres archivos en la misma carpeta:
   - `index.html`
   - `styles.css`
   - `script.js`
2. Un navegador web

## 🚀 Uso Avanzado

### Cálculo Automático
La calculadora se actualiza automáticamente cuando cambias cualquier valor. No necesitas presionar el botón "Calcular" cada vez.

### Atajos de Teclado
- `Ctrl + Enter` / `Cmd + Enter`: Forzar recálculo

### Personalización de Descuentos
En la sección "Tabla de Precios por Volumen":
1. Define hasta 4 niveles de descuento
2. Ingresa la cantidad mínima
3. Ingresa el porcentaje de descuento
4. La tabla se actualiza automáticamente

## ❓ Preguntas Frecuentes

**¿Puedo guardar mis cálculos?**
Sí, solo guarda la página web con `Ctrl + S` y los valores se mantendrán.

**¿Funciona sin internet?**
Sí, 100% offline. No necesitas conexión una vez descargada.

**¿Puedo modificarla?**
Sí, todos los archivos son código abierto y editables.

**¿Qué pasa si el margen + comisiones suman más del 100%?**
La calculadora te alertará que no es posible calcular un precio viable.

**¿Cómo calculo la mano de obra por prenda?**
```
Costo por hora del operario / 60 × minutos por prenda
Ejemplo: $100/hora, 6 minutos por prenda = $100/60 × 6 = $10
```

## 📊 Interpretación de Resultados

### Si tu utilidad es negativa ❌
- Tus costos son muy altos o tu margen muy bajo
- Opciones: reducir costos, aumentar precio, o aumentar volumen

### Si tu punto de equilibrio es muy alto 📈
- Necesitas vender muchas unidades para cubrir fijos
- Considera: reducir costos fijos o aumentar margen

### Si tu precio final parece alto 💰
- Revisa que hayas incluido TODOS los costos reales
- Compara con competencia similar (calidad, tiempos)
- Recuerda: precio bajo ≠ éxito, valor ≠ precio

## 🎯 Próximos Pasos

Una vez que tengas tus números claros:

1. **Valida con el mercado**: ¿Tus clientes pagarían ese precio?
2. **Ajusta tu oferta**: Juega con calidad/precio/volumen
3. **Define tu nicho**: ¿Competirás en precio o en valor/diseño?
4. **Haz pruebas**: Empieza con pedidos pequeños y escala

## 📚 Documentación Adicional

### Guías Incluidas:
1. **`GUIA-CALCULO-DTF.md`** ⭐ NUEVO
   - Explicación detallada del cálculo DTF por dimensiones
   - Ejemplos prácticos paso a paso
   - Casos de uso reales (diseños pequeños, medianos, grandes)
   - Estrategias de optimización de costos
   - Ejercicios prácticos con tus datos

2. **`INICIO-RAPIDO.md`**
   - Empieza a usar la calculadora en 3 minutos
   - Prueba con ejemplos precargados
   - Escenarios comunes

3. **`ejemplos-configuracion.md`**
   - Configuraciones por técnica (DTF, Serigrafía, Vinil, Sublimación)
   - Casos de uso específicos

4. **`checklist-preparacion.md`**
   - Lista completa de datos a reunir
   - No olvides ningún costo

## 📞 Soporte

Si tienes dudas sobre:
- **Cálculo DTF**: Lee `GUIA-CALCULO-DTF.md` ⭐
- **Fórmulas**: Revisa la sección "Fórmulas Utilizadas"
- **Uso básico**: Lee `INICIO-RAPIDO.md`
- **Interpretación**: Revisa "Interpretación de Resultados"

## 📄 Licencia

Libre para uso personal y comercial.

---

**¡Éxito con tu negocio de playeras! 🚀👕**

