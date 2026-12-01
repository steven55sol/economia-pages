/**
 * Traducción de las expresiones de texto de `topics.js` a LaTeX para KaTeX.
 *
 * La clave es exactamente el valor de `expression` que aparece en el contenido.
 * Las fórmulas que no estén en este mapa se siguen mostrando como texto plano,
 * lo que permite migrarlas de a poco sin romper ninguna página.
 */
const tex = String.raw;

export const formulaLatex = {
  // Interés simple
  'I = C · i · n': tex`I = C \cdot i \cdot n`,
  'C = I ÷ (i · n)': tex`C = \frac{I}{i \cdot n}`,
  'M = C · (1 + i · n)': tex`M = C \cdot (1 + i \cdot n)`,
  'i = I ÷ (C · n)': tex`i = \frac{I}{C \cdot n}`,
  'n = I ÷ (C · i)': tex`n = \frac{I}{C \cdot i}`,

  // Interés compuesto
  'M = C · (1 + i)ⁿ': tex`M = C \cdot (1 + i)^{n}`,
  'C = M ÷ (1 + i)ⁿ': tex`C = \frac{M}{(1 + i)^{n}}`,
  'i = (M ÷ C)^(1/n) − 1': tex`i = \left(\frac{M}{C}\right)^{1/n} - 1`,
  'n = log(M ÷ C) ÷ log(1 + i)': tex`n = \frac{\log\left(\frac{M}{C}\right)}{\log(1 + i)}`,
  'I = M − C = C · [(1 + i)ⁿ − 1]': tex`I = M - C = C \cdot \left[(1 + i)^{n} - 1\right]`,

  // Descuento simple
  'D = M · d · n': tex`D = M \cdot d \cdot n`,
  'M = C ÷ (1 − d · n)': tex`M = \frac{C}{1 - d \cdot n}`,
  'C = M · (1 − d · n)': tex`C = M \cdot (1 - d \cdot n)`,
  'd = D ÷ (M · n)': tex`d = \frac{D}{M \cdot n}`,
  'n = D ÷ (M · d)': tex`n = \frac{D}{M \cdot d}`,

  // Tasas y equivalencias
  'i anual = i del período · m': tex`i_{\text{anual}} = i_{\text{del período}} \cdot m`,
  'TEA = (1 + i)^m − 1': tex`TEA = (1 + i)^{m} - 1`,
  'i = (1 + TEA)^(1/m) − 1': tex`i = (1 + TEA)^{1/m} - 1`,
  'TEA = (1 + j/m)^m − 1': tex`TEA = \left(1 + \frac{j}{m}\right)^{m} - 1`,
  'i = d ÷ (1 − d · n)   y   d = i ÷ (1 + i · n)': tex`i = \frac{d}{1 - d \cdot n} \quad \text{y} \quad d = \frac{i}{1 + i \cdot n}`,
  'i = j ÷ m': tex`i = \frac{j}{m}`,
  'j = m · [(1 + TEA)^(1/m) − 1]': tex`j = m \cdot \left[(1 + TEA)^{1/m} - 1\right]`,
  '(1 + i_1)^m_1 = (1 + i_2)^m_2': tex`(1 + i_{1})^{m_{1}} = (1 + i_{2})^{m_{2}}`,
  'i_anual = i_mensual · 12': tex`i_{\text{anual}} = i_{\text{mensual}} \cdot 12`,

  // Ecuaciones de valor y diagrama de tiempo
  'Σ obligaciones = Σ pagos': tex`\sum \text{obligaciones} = \sum \text{pagos}`,
  'C = M ÷ (1 + i · n)': tex`C = \frac{M}{1 + i \cdot n}`,
  'V_FF = F_k · (1 + i)^(FF − k)': tex`V_{FF} = F_{k} \cdot (1 + i)^{FF - k}`,
  'V_FF = Σ F_k · (1 + i)^(FF − k)': tex`V_{FF} = \sum F_{k} \cdot (1 + i)^{FF - k}`,
  'Σ obligaciones = Σ pagos (en la misma fecha focal)': tex`\sum \text{obligaciones} = \sum \text{pagos} \quad (\text{misma fecha focal})`,
  'Σ V_FF (entradas) = Σ V_FF (salidas)': tex`\sum V_{FF}\,(\text{entradas}) = \sum V_{FF}\,(\text{salidas})`,
  'Σ F_antes = Σ F_después': tex`\sum F_{\text{antes}} = \sum F_{\text{después}}`,
  'P = Σ F_k · (1 + i)^(FF − k)': tex`P = \sum F_{k} \cdot (1 + i)^{FF - k}`,
  'Saldo = Σ deudas − Σ pagos': tex`\text{Saldo} = \sum \text{deudas} - \sum \text{pagos}`,

  // Anualidades
  'C = R · [(1 + i)^n − 1] ÷ [i(1 + i)^n]': tex`C = \frac{R \cdot \left[(1 + i)^{n} - 1\right]}{i(1 + i)^{n}}`,
  'M = R · [((1 + i)^n − 1) ÷ i]': tex`M = R \cdot \left[\frac{(1 + i)^{n} - 1}{i}\right]`,
  'R = C · [i(1 + i)^n] ÷ [(1 + i)^n − 1]': tex`R = \frac{C \cdot \left[i(1 + i)^{n}\right]}{(1 + i)^{n} - 1}`,
  'R = M · [i ÷ ((1 + i)^n − 1)]': tex`R = M \cdot \left[\frac{i}{(1 + i)^{n} - 1}\right]`,
  'n = −log(1 − C·i ÷ R) ÷ log(1 + i)': tex`n = \frac{-\log\left(1 - \frac{C \cdot i}{R}\right)}{\log(1 + i)}`,

  // Tipos de anualidades
  'C = R · [1 − (1 + i)^−n] ÷ i': tex`C = \frac{R \cdot \left[1 - (1 + i)^{-n}\right]}{i}`,
  'C_anticipada = C_vencida · (1 + i)': tex`C_{\text{anticipada}} = C_{\text{vencida}} \cdot (1 + i)`,
  'C_a = R · [1 − (1 + i)^−n] ÷ i · (1 + i)': tex`C_{a} = \frac{R \cdot \left[1 - (1 + i)^{-n}\right]}{i} \cdot (1 + i)`,
  'C_d = C_vencida · (1 + i)^−k': tex`C_{d} = C_{\text{vencida}} \cdot (1 + i)^{-k}`,
  'C = R ÷ i': tex`C = \frac{R}{i}`,
  'C = (R ÷ i) · (1 + i)': tex`C = \left(\frac{R}{i}\right) \cdot (1 + i)`,
  'C_a = (R ÷ i) · (1 + i)': tex`C_{a} = \left(\frac{R}{i}\right) \cdot (1 + i)`,
  'C = Σ R · (1 + i)^−t · p_t': tex`C = \sum R \cdot (1 + i)^{-t} \cdot p_{t}`,
  'E[R_t] = R · p_t': tex`E[R_{t}] = R \cdot p_{t}`,
  'M = Σ R · (1 + i)^(n − t) · p_t': tex`M = \sum R \cdot (1 + i)^{n - t} \cdot p_{t}`,
  'M_a = R · [((1 + i)^n − 1) ÷ i] · (1 + i)': tex`M_{a} = R \cdot \left[\frac{(1 + i)^{n} - 1}{i}\right] \cdot (1 + i)`,
  'C_a = C · (1 + i)': tex`C_{a} = C \cdot (1 + i)`,
  'k = 0': tex`k = 0`,
  'C_d = R · [1 − (1 + i)^−n] ÷ i · (1 + i)^−k': tex`C_{d} = \frac{R \cdot \left[1 - (1 + i)^{-n}\right]}{i} \cdot (1 + i)^{-k}`,
  'C_k = R · [1 − (1 + i)^−n] ÷ i': tex`C_{k} = \frac{R \cdot \left[1 - (1 + i)^{-n}\right]}{i}`,
  'C_d = C · (1 + i)^−k': tex`C_{d} = C \cdot (1 + i)^{-k}`,
  'i_p = (1 + i_c)^(m_c ÷ m_p) − 1': tex`i_{p} = (1 + i_{c})^{\frac{m_{c}}{m_{p}}} - 1`,
  'C = R · [1 − (1 + i_p)^−n] ÷ i_p': tex`C = \frac{R \cdot \left[1 - (1 + i_{p})^{-n}\right]}{i_{p}}`,
  'M = R · [((1 + i_p)^n − 1) ÷ i_p]': tex`M = R \cdot \left[\frac{(1 + i_{p})^{n} - 1}{i_{p}}\right]`,
  'R = C · i': tex`R = C \cdot i`,

  // Gradientes
  'C_G = G · [(1 + i)^n − i·n − 1] ÷ [i²(1 + i)^n]': tex`C_{G} = \frac{G \cdot \left[(1 + i)^{n} - i \cdot n - 1\right]}{i^{2}(1 + i)^{n}}`,
  'M_G = G · [((1 + i)^n − 1) ÷ i − n] ÷ i': tex`M_{G} = \frac{G \cdot \left[\frac{(1 + i)^{n} - 1}{i} - n\right]}{i}`,
  'C = R · [(1 + i)^n − 1] ÷ [i(1 + i)^n] + C_G': tex`C = \frac{R \cdot \left[(1 + i)^{n} - 1\right]}{i(1 + i)^{n}} + C_{G}`,
  'G = C_G · [i²(1 + i)^n] ÷ [(1 + i)^n − i·n − 1]': tex`G = \frac{C_{G} \cdot \left[i^{2}(1 + i)^{n}\right]}{(1 + i)^{n} - i \cdot n - 1}`,
  'C_A = G · [(1 + i)^n − i·n − 1] ÷ [i²(1 + i)^n]': tex`C_{A} = \frac{G \cdot \left[(1 + i)^{n} - i \cdot n - 1\right]}{i^{2}(1 + i)^{n}}`,
  'C_G = R · [1 − ((1 + g) ÷ (1 + i))^n] ÷ (i − g)': tex`C_{G} = \frac{R \cdot \left[1 - \left(\frac{1 + g}{1 + i}\right)^{n}\right]}{i - g}`,
  'C_G = n · R ÷ (1 + i)': tex`C_{G} = \frac{n \cdot R}{1 + i}`,
};
