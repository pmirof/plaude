---
name: app-release-check
description: >-
  Úsala antes de publicar o actualizar una app en App Store o Google Play (iOS, Android): comprueba que todo está listo y da un veredicto basado en pruebas. Para web, servidor o WordPress usa preflight-check.
---

# Lista para publicar

Revisa y da un veredicto. No subas, no envíes a revisión y no cambies nada en App Store Connect ni en Play Console.

## Cómo trabajar
1. Averigua qué plataformas tiene el proyecto y evalúa solo esas.
2. Abre las páginas oficiales enlazadas y confirma que cada requisito sigue vigente. Las cifras de abajo se comprobaron el 26-12-2026 y caducan. Si una página no se puede leer, márcalo como **sin verificar**.
3. Marca cada punto como comprobado, con aviso, falla, sin verificar o no aplica, con su prueba: orden ejecutada, archivo y línea, o "confirmado en la consola" por el usuario. Lo que solo se ve en la consola pregúntalo; no lo des por hecho.

## Las dos plataformas
- Compila en modo release y pasa las pruebas del proyecto. Recorre los flujos principales en simulador o dispositivo; cámara, pagos y notificaciones, en dispositivo real.
- Sin datos de prueba, textos de relleno, URL de desarrollo ni claves dentro de la app.
- El servidor de producción responde y la cuenta de prueba para revisión funciona.
- Versión y número de compilación mayores que los publicados.
- Política de privacidad en una URL pública, enlazada en la ficha y dentro de la app.
- Las declaraciones de datos coinciden con lo que hacen el código y las librerías de terceros.
- Si se pueden crear cuentas, se pueden borrar desde la app.
- Icono, capturas, textos, contacto y calificación por edad completos.

## iOS (App Store)
| Comprobar | Fuente oficial |
|---|---|
| Compilada con Xcode 26 o posterior y SDK 26; destino mínimo iOS 13 o superior (`xcodebuild -version`, ajustes del proyecto) | [Requisitos próximos](https://developer.apple.com/news/upcoming-requirements/) |
| Completa y sin fallos, cuenta de demostración, servidor encendido (2.1); compras dentro de la app funcionando | [Normas de revisión](https://developer.apple.com/app-store/review/guidelines/) |
| Si usa inicio de sesión de terceros como cuenta principal, ofrece otra opción equivalente (4.8, con excepciones) | [Normas de revisión](https://developer.apple.com/app-store/review/guidelines/) |
| Borrado de cuenta dentro de la app, borrando datos y no solo desactivando; con Sign in with Apple, revocar tokens | [Borrado de cuentas](https://developer.apple.com/support/offering-account-deletion-in-your-app/) |
| Motivos declarados para las API que lo exigen, también de SDK de terceros (`PrivacyInfo.xcprivacy`) | [Manifiesto de privacidad](https://developer.apple.com/documentation/bundleresources/privacy-manifest-files) |
| Etiquetas de privacidad en App Store Connect | [App privacy details](https://developer.apple.com/app-store/app-privacy-details/) |
| Cuestionario de edad actualizado; no puede quedar "Unrated" | [Calificaciones](https://developer.apple.com/help/app-store-connect/reference/app-information/age-ratings-values-and-definitions) |
| Capturas sin transparencia en los tamaños obligatorios (iPhone, y iPad 13" si la app es para iPad) | [Tamaños de capturas](https://developer.apple.com/help/app-store-connect/reference/app-information/screenshot-specifications) |
| Preguntas de cifrado respondidas | [Cifrado](https://developer.apple.com/help/app-store-connect/manage-app-information/overview-of-export-compliance) |
| Estado de comerciante de la UE (DSA) declarado y verificado | [DSA](https://developer.apple.com/help/app-store-connect/manage-compliance-information/manage-european-union-digital-services-act-trader-requirements) |

## Android (Google Play)
| Comprobar | Fuente oficial |
|---|---|
| `targetSdk` 36 o superior (Wear OS y Automotive: 35; TV y XR: 34) | [API objetivo](https://developer.android.com/google/play/requirements/target-sdk) |
| Se publica como Android App Bundle (`.aab`), firmado, con Play App Signing; `versionCode` mayor | [App Bundle](https://developer.android.com/guide/app-bundle) · [Firma](https://support.google.com/googleplay/android-developer/answer/9859152) |
| Las librerías nativas admiten páginas de 16 KB (obligatorio para actualizaciones desde el 1-2-2027) | [16 KB](https://developer.android.com/guide/practices/page-sizes) |
| Formulario de seguridad de los datos completo | [Data safety](https://support.google.com/googleplay/android-developer/answer/10787469) |
| Borrado de cuenta en la app y además en un enlace web | [Borrado de cuentas](https://support.google.com/googleplay/android-developer/answer/13327111) |
| Calificación de contenido y público objetivo | [Calificación](https://support.google.com/googleplay/android-developer/answer/9859655) · [Preparar la app](https://support.google.com/googleplay/android-developer/answer/9859455) |
| Permisos sensibles (SMS, llamadas…) declarados, con vídeo; la revisión puede tardar semanas | [Permisos](https://support.google.com/googleplay/android-developer/answer/9214102) |
| Cuenta personal creada después del 13-11-2023: prueba cerrada con 12 personas durante 14 días seguidos | [Pruebas obligatorias](https://support.google.com/googleplay/android-developer/answer/14151465) |
| Paquete registrado en la verificación de desarrolladores | [Verificación](https://developer.android.com/developer-verification) |
| Si cobra dentro de la app, Play Billing Library con soporte (8 o superior) | [Versiones de Billing](https://developer.android.com/google/play/billing/deprecation-faq) |
| Acceso para revisión: credenciales de prueba si algo exige iniciar sesión | [Preparar la app](https://support.google.com/googleplay/android-developer/answer/9859455) |
| Icono 512×512, gráfico 1024×500, al menos 2 capturas; nombre 30, descripción corta 80, larga 4000 caracteres | [Ficha](https://support.google.com/googleplay/android-developer/answer/9866151) |

## Veredicto
Tabla por plataforma con cada punto, su estado y su prueba, y UNA conclusión:
- **🟢 Lista para publicar**: todo lo aplicable comprobado.
- **🟡 Lista con avisos**: avisos o pendientes de bajo impacto.
- **🔴 No lista**: algo falla o falta la prueba de un requisito obligatorio. Di cómo arreglarlo y en qué orden.
