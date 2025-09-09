import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, of } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class TranslationService {
  private translations: any = {
    'ar': {
    "nav": {
    "home": "الرئيسية",
    "search": "البحث",
      "account": "حسابي",
    "logo" : "طيران",

    "myBookings": "حجوزاتي",
    "offers": "العروض",
    "contact": "اتصل بنا",
    "language": "الإنجليزية",
    "login": "تسجيل الدخول",
    "register": "إنشاء حساب"
  },
      'home': {
        'hero': {
          'title': 'بوابتك لأفضل الرحلات',
          'subtitle': 'قارن بين مئات الخيارات واختر الأنسب لك',
          'searchButton': 'اعثر على رحلتك الآن'
        },
        'features': {
          'label':'معنا، كل وجهة قريبة',
          'bestPrices': 'أفضل الأسعار',
          'bestPricesDesc': '  وفّر المال والوقت مع ضمان أفضل تجربة سفر',
          'secure': 'حجز آمن',
          'secureDesc': "بياناتك ومدفوعاتك محمية بأعلى معايير الأمان",
          'support': 'دعم 24/7',
          'supportDesc': 'فريقنا معك في أي وقت، في أي مكان'
        },
        'destinations': {
          'title': 'الوجهات الشعبية'
        }
      },
      'search': {
        'oneWay': 'ذهاب فقط',
        'roundTrip': 'ذهاب وعودة', 
         "multicity": "وجهات متعددة",
        'from': 'من',
        'to': 'إلى',
        'departure': 'تاريخ المغادرة',
        'return': 'تاريخ العودة',
        'passengers': 'المسافرون',
        'adults': 'بالغين',
        'children': 'أطفال',
        'infants': 'رضع',
    'placeholder':"مدينة أو مطار",

        'class': 'فئة المقعد',
      "multiCity": {
    "title": "رحلات متعددة",
    "addFlight": "أضف رحلة",
    "segment": "رحلة"
      }},
    
      "flight": {
    "departure": "المغادرة",
    "arrival": "الوصول",
    "duration": "مدة الرحلة",
    "price": "السعر",
    "airline": "شركة الطيران",
    "flightNumber": "رقم الرحلة",
    "aircraft": "نوع الطائرة",
    "availableSeats": "المقاعد المتاحة",
    "bookNow": "احجز الآن",
    // "details": "التفاصيل",
    "amenities": "الخدمات المتاحة",
    "baggage": "الأمتعة",
    "cabin": "أمتعة يدوية",
    "checked": "أمتعة مسجلة",
    "details": {
      "title": "تفاصيل الرحلة",
        "date": "تاريخ المغادرة",
        "duration": "مدة الرحلة",
        "stops": "التوقفات",
        "stopsCount": "توقفات",
        "aircraft": "نوع الطائرة",
        "airline": "شركة الطيران",
      "flightNumber": "رقم الرحلة",
        "amenities": "الخدمات المتاحة",
        "perPerson": "لكل شخص",
        "related": {
            "title": "رحلات ذات صلة"
    }
  }},
  "booking": {
    "passengerInfo": "معلومات المسافرين",
    "contactInfo": "معلومات الاتصال",
    "paymentInfo": "معلومات الدفع",
    "firstName": "الاسم الأول",
    "lastName": "اسم العائلة",
    "dateOfBirth": "تاريخ الميلاد",
    "nationality": "الجنسية",
    "passportNumber": "رقم جواز السفر",
    "passportExpiry": "تاريخ انتهاء الجواز",
    "email": "البريد الإلكتروني",
    "phone": "رقم الهاتف",
    "confirmBooking": "تأكيد الحجز",
    "totalPrice": "السعر الإجمالي",
    "bookingReference": "رقم الحجز"
  },
  "common": {
    "loading": "جاري التحميل...",
    "error": "حدث خطأ",
    "success": "تم بنجاح",
    "cancel": "إلغاء",
    "confirm": "تأكيد",
    "save": "حفظ",
    "edit": "تعديل",
    "delete": "حذف",
    "back": "رجوع",
    "next": "التالي",
    "previous": "السابق",
    "close": "إغلاق",
    "select": "اختر",
    "required": "مطلوب",
    "years": "سنوات",
    "share": "مشاركة"
  }
      ,
  
  "footer": {
    "aboutUs": "من نحن",
    "privacy": "سياسة الخصوصية",
    "terms": "الشروط والأحكام",
    "contact": "اتصل بنا",
    "followUs": "تابعنا",
    "newsletter": "النشرة الإخبارية",
    "subscribe": "اشترك",
    "copyright": "جميع الحقوق محفوظة",
    "company": "الشركة",
    "support": "الدعم",
    "legal": "قانوني",
    "contactInfo": "معلومات الاتصال",
    "companyDescription": "شركة رائدة في مجال حجوزات الطيران، نقدم أفضل الخدمات وأكثرها موثوقية للمسافرين."

    ,
    "links": {
    "about": "عن الشركة",
    "blog": "المدونة", 
    "contact": "اتصل بنا",
    "faq": "الأسئلة الشائعة",
    "terms": "الشروط والأحكام",
    "privacy": "الخصوصية"
  }

  }
}
    ,
    'en': {
        "nav": {
    "home": "Home",
    "search": "Search",
      "account": " My Account",
    "myBookings": "My Bookings",
    "offers": "Offers",
    "contact": "Contact Us",
    "language": "العربية",
    "login": "Login",
    "register": "Register",
    "logo" : "Logo"
  },
      'home': {
        'hero': {
          
    "title": "Your Gateway to the Best Trips",
    "subtitle": "Browse through hundreds of options and choose the best for you",
    "searchButton": "Find Your Trip Now"
        },
        'features': {
         "label": "With us, every destination is near",
  "bestPrices": "Best Prices",
  "bestPricesDesc": "Save money and time while guaranteeing the best travel experience",
  "secure": "Secure Booking",
  "secureDesc": "Your data and payments are protected by the highest security standards",
  "support": "24/7 Support",
  "supportDesc": "Our team is with you anytime, anywhere"
        },
        'destinations': {
          'title': 'Popular Destinations'
        }
      },
      'search': {
        'oneWay': 'One Way',
        'roundTrip': 'Round Trip',
        'from': 'From',
        'to': 'To',
        'departure': 'Departure Date',
        'return': 'Return Date',
        'passengers': 'Passengers',
        'adults': 'Adults',
        'children': 'Children',
        'infants': 'Infants',
        'placeholder':"City or Airport",
        'class': 'Seat Class',
        "multicity": "Multi-city"
        ,
  "multiCity": {
    "title": "Multiple Flights",
    "addFlight": "Add Flight", 
    "segment": "Flight"
  }
      },
      'common': {
        'years': 'years',
        'confirm': 'Confirm',
        'loading': 'Loading...',
        'economy': 'Economy',
        'premium': 'Premium',
        'business': 'Business',
        'first': 'First',
        'back': 'Back',
        'share': 'Share'
      },
      'flight': {
        "departure": "Departure",
    "arrival": "Arrival",
    "duration": "Duration",
    "price": "Price",
    "airline": "Airline",
    "flightNumber": "Flight Number",
    "aircraft": "Aircraft Type",
    "availableSeats": "Available Seats",
    "bookNow": "Book Now",
    "amenities": "Amenities",
    "baggage": "Baggage",
    "cabin": "Cabin Baggage",
    "checked": "Checked Baggage",
    "details": {
      "title": "Flight Details",
      "date": "Departure Date",
      "duration": "Duration",
      "stops": "Stops",
      "stopsCount": "stops",
      "airline": "Airline",
      "flightNumber": "Flight Number",
      "aircraft": "Aircraft Type",
      "amenities": "Available Amenities",
      "perPerson": "per person",
      "related": {
        "title": "Related Flights"
      }
    }
      },
      "footer": {
    "aboutUs": "About Us",
    "privacy": "Privacy Policy",
    "terms": "Terms",
    "contact": "Contact Us",
    "followUs": "Follow Us",
    "newsletter": "Newsletter",
    "subscribe": "Subscribe",
    "copyright": "All rights reserved",
    "company": "Company",
    "support": "Support",
    "legal": "Legal",
    "contactInfo": "Contact Information",
        "companyDescription": "A leading company in flight bookings, we provide the best and most reliable services for travelers."
,
     "links": {
    "about": "About Us",
    "blog": "Blog",
    "contact": "Contact Us",
    "faq": "FAQ",
    "terms": "Terms & Conditions",
    "privacy": "Privacy Policy"

  }
}
}
  
  };
  
  private currentLang = 'ar';
  private currentLangSubject = new BehaviorSubject<string>(this.currentLang);
  public currentLang$ = this.currentLangSubject.asObservable();

  loadTranslations(lang: string): Observable<any> {
    console.log(`تحميل ترجمات ${lang}`);
    
    if (this.translations[lang]) {
      this.currentLang = lang;
      this.currentLangSubject.next(lang);
      return of(this.translations[lang]);
    } else {
      console.warn(`اللغة ${lang} غير مدعومة، استخدام العربية افتراضي`);
      this.currentLang = 'ar';
      this.currentLangSubject.next('ar');
      return of(this.translations['ar']);
    }
  }

  getTranslation(key: string): string {
    return this.getTranslationByLang(key, this.currentLang);
  }

  getTranslationByLang(key: string, lang: string): string {
    if (!this.translations[lang]) {
      console.warn(`الترجمات للغة ${lang} غير محملة`);
      return key;
    }

    const keys = key.split('.');
    let value = this.translations[lang];

    for (const k of keys) {
      value = value ? value[k] : null;
      if (value === undefined || value === null) {
        return key;
      }
    }

    return value;
  }

  setLanguage(lang: string): void {
    this.loadTranslations(lang).subscribe();
  }

  getCurrentLanguage(): string {
    return this.currentLang;
  }

  getCurrentDirection(): string {
    return this.currentLang === 'ar' ? 'rtl' : 'ltr';
  }
}
