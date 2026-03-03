# CSS Kararları

## 1. Breakpoint Seçimi
- **Neden 640px ve 1024px seçtim?**
  Bu çözünürlükler modern cihaz standartlarına (mobil, tablet, masaüstü) uygun olduğu için seçilmiştir. 640px tablet geçişi için, 1024px ise dizüstü/masaüstü görünümü için ideal eşiklerdir.
- **İçeriğim bu noktalarda nasıl değişiyor?**
  Mobil görünümde tek sütunlu ve dikey bir düzen hakimken, tablet ve masaüstünde yatay yerleşimler (Hakkımda bölümündeki yan yana düzen ve projelerdeki 3 sütunlu ızgara) devreye giriyor.

## 2. Layout Tercihleri
- **Header için neden Flexbox seçtim?**
  Logo ve navigasyon menüsünü yatay eksende uçlara yaslamak (justify-content: space-between) ve dikeyde hizalamak için Flexbox en pratik ve etkili çözümdür.
- **Proje kartları için neden Grid seçtim?**
  İki boyutlu bir ızgara yapısı kurmak ve kartların hem genişliklerini hem de aralarındaki boşlukları (gap) hassas bir şekilde yönetmek için Grid sistemi kullanılmıştır.
- **auto-fit mi auto-fill mi kullandım, neden?**
  `auto-fit` kullandım. Bu sayede tarayıcı, mevcut kartları ekran genişliğine göre en iyi şekilde sığdırıyor ve kalan boş alanı mevcut elemanlar arasında paylaştırarak daha dengeli bir görünüm sağlıyor.

## 3. Design Tokens
- **Hangi renk paletini seçtim ve neden?**
  Koyu bir tema üzerine canlı mor (`#8b5cf6`) ve pembe (`#ec4899`) tonları seçilmiştir. Bu, modern bir teknoloji portfolyosu hissiyatı verir ve yüksek kontrastla okunabilirliği artırır.
- **Spacing skalasını nasıl belirledim?**
  0.25rem bazlı bir skala (`xs`'den `3xl`'e) kullanılmıştır. Bu tutarlı boşluk hiyerarşisi, tasarımın daha profesyonel ve düzenli görünmesini sağlar.
- **Fluid typography için clamp değerlerini nasıl ayarladım?**
  `clamp(min, preferred, max)` yapısıyla font boyutlarının ekran genişliğine göre akıcı bir şekilde büyümesini sağladım. Böylece mobilde aşırı büyük, masaüstünde ise çok küçük kalmayan dinamik bir tipografi elde ettim.

## 4. Responsive Stratejiler
- **Mobile-first yaklaşımını nasıl uyguladım?**
  Temel stilleri mobil görünüm için yazdım ve `min-width` kullanarak daha geniş ekranlar için geliştirmeler (progressive enhancement) ekledim.
- **Hangi elemanlar breakpoint'lerde değişiyor?**
  Navigasyon menüsü (dikeyden yataya), "Hakkımda" içeriği (dikeyden yan yana) ve Proje Grid'i (sütun sayısı) ekran boyutuna göre değişmektedir.
- **Görsel boyutları nasıl yönettim?**
  `max-width: 100%` ve `height: auto` kullanarak görsellerin taşıyıcı dışına taşmasını önledim. Proje kartlarında `object-fit: cover` ile boy oranlarını korudum.
