import React from 'react';
import './MainPage.css'
import Header from '../Header/Header.jsx'
import photo from '../../images/photo.jpg'
import seva from '../../images/seva.jpg'
function Main(){
    return(
        <>
            <Header/>
            <main className='content'>
                <section className='promo'>
                    <div className='promo_container'>
                        <h1 className='promo_text'>AISEC</h1>
                        <p className='promo__subtitle'>Зачем рисковать с зарубежными GPT?
AISEC - ваш чат остаётся в родном цифровом пространстве!</p>
                    </div>
                </section>
                <section className='chat'>
                    <div className='chat_container'>
                        <div className='chat_text_cont'>
                            <p className='chat_text'>Чат-бот работает на основе интеллектуального RAG-ассистента, обеспечивающего автоматизацию анализа 
                            нормативно-правовой базы в сфере информационной безопасности, генерацию юридически значимых документов и форм отчетности, 
                            а также предоставление экспертных рекомендаций в диалоговом формате. Чат-бот способен интерпретировать регуляторные требования, 
                            адаптировать их под внутренние процессы организации и существенно снижать нагрузку на специалистов за счет ускорения рутинной 
                            и аналитической работы;</p>
                            <button className='chat_button'>Получить доступ к бете</button>
                        </div>
                        <img className='chat_photo' src={photo}></img>
                    </div>
                </section>
                <section className='about_us'>
                    <div className='about_us_container'>
                        <div className='about_us_person'>
                            <div className='photo-wrapper'>
                                <img className='about_us_person_image' src={seva}/>
                            </div>
                            <h2 className='about_us_person_name'>Тарханов Всеволод</h2>
                            <text className='about_us_person_text'>Ебашу сайты и кабины. 24 года, ебанул фон в виде флага россии случайно</text>
                        </div>
                        <div className='about_us_person'>
                            <div className='photo-wrapper'>
                                <img className='about_us_person_image' src={seva}/>
                            </div>
                            <h2 className='about_us_person_name'>Тарханов Всеволод</h2>
                            <text className='about_us_person_text'>Ебашу сайты и кабины. 24 года, ебанул фон в виде флага россии случайно</text>
                        </div>
                        <div className='about_us_person'>
                            <div className='photo-wrapper'>
                                <img className='about_us_person_image' src={seva}/>
                            </div>
                            <h2 className='about_us_person_name'>Тарханов Всеволод</h2>
                            <text className='about_us_person_text'>Ебашу сайты и кабины. 24 года, ебанул фон в виде флага россии случайно</text>
                        </div>
                        <div className='about_us_person'>
                            <div className='photo-wrapper'>
                                <img className='about_us_person_image' src={seva}/>
                            </div>
                            <h2 className='about_us_person_name'>Тарханов Всеволод</h2>
                            <text className='about_us_person_text'>Ебашу сайты и кабины. 24 года, ебанул фон в виде флага россии случайно</text>
                        </div>
                        <div className='about_us_person'>
                            <div className='photo-wrapper'>
                                <img className='about_us_person_image' src={seva}/>
                            </div>
                            <h2 className='about_us_person_name'>Тарханов Всеволод</h2>
                            <text className='about_us_person_text'>Ебашу сайты и кабины. 24 года, ебанул фон в виде флага россии случайно</text>
                        </div>
                    </div>
                </section>
            </main>
            <section class="advantages-section">
  <div class="container">
    <h2 class="section-title">Почему AISEC - выбор профессионалов</h2>
    
    <div class="advantages-grid">

      <div class="advantage-card">
        <div class="advantage-icon">🔒</div>
        <h3>Полное шифрование данных</h3>
        <p>Все сообщения защищены алгоритмами AES-256, даже при перехвате трафика данные остаются нечитаемыми.</p>
      </div>
      

      <div class="advantage-card">
        <div class="advantage-icon">👊🏻</div>
        <h3>ИИ с защитой от утечек</h3>
        <p>Автоматически распознаёт и блокирует попытки передать конфиденциальную информацию.</p>
      </div>
      

      <div class="advantage-card">
        <div class="advantage-icon">⛈️</div>
        <h3>Работает в любых условиях</h3>
        <p>Локальные серверы и резервные каналы связи гарантируют доступность даже при сбоях интернета.</p>
      </div>
      

      <div class="advantage-card">
        <div class="advantage-icon">📊</div>
        <h3>Встроенный аудит безопасности</h3>
        <p>Генерация отчётов для проверок по 152-ФЗ и GDPR без ручного сбора данных.</p>
      </div>
    </div>
  </div>
</section>

            <footer class="site-footer">
                <div class="footer-container">
                    <div class="footer-contacts">
                        <h3>Свяжитесь с нами</h3>
                        <div class="contact-links">
                            <a href="mailto:AISEC@AISEC.ru" class="contact-link email">
                                <svg class="contact-icon" viewBox="0 0 24 24">
                                    <path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/>
                                </svg>
                                AISEC@AISEC.ru
                            </a>
        

                            <a href="https://vk.com/AISEC" target="_blank" class="contact-link vk">
                                <svg class="contact-icon" xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="#0077FF">
                                    <path d="M12.001 0C5.373 0 0 5.373 0 12.001c0 6.628 5.373 12 12.001 12C18.628 24.001 24 18.628 24 12.001 24 5.373 18.628 0 12.001 0zm5.653 17.332h-1.653c-.716 0-.883-.582-2.123-1.802-1.003-.983-1.451-.915-1.699-.915-.284 0-.374.066-.374.66v1.296c0 .47-.136.762-1.035.762-1.507 0-3.244-1.165-4.569-3.36-1.296-2.13-1.412-3.068-1.412-3.327 0-.289.184-.461.577-.461h1.653c.423 0 .579.193.738.577.81 1.971 2.192 3.587 2.618 3.587.206 0 .284-.123.284-.577v-1.051c-.058-1.06-.652-1.148-.652-1.565 0-.196.155-.388.464-.388h2.623c.399 0 .532.164.532.496v1.142c0 .31.135.419.225.419.184 0 .357-.104.694-.46.494-.526.88-1.11 1.215-1.694.133-.216.31-.403.748-.403h1.653c.21 0 .435 0 .552.14.116.14.095.371.02.553-.814 1.916-2.276 3.356-2.297 3.356-.185.231-.273.346 0 .626.168.176.72.7 1.064 1.107.652.755.988 1.215 1.123 1.47.12.238.03.543-.44.543z"/>
                                </svg>
                                vk.com/AISEC
                            </a>

                            <a href="https://t.me/AISEC" target="_blank" class="contact-link telegram">
                                <svg class="contact-icon" viewBox="0 0 24 24">
                                    <path d="M9.78 18.65l.28-4.23 7.68-6.92c.34-.31-.07-.46-.52-.19L7.74 13.3 3.64 12c-.88-.25-.89-.86.2-1.3l15.97-6.16c.73-.33 1.43.18 1.15 1.3l-2.72 12.81c-.19.91-.74 1.13-1.5.71L12.6 16.3l-1.99 1.93c-.23.23-.42.42-.83.42z"/>
                                </svg>
                                t.me/AISEC
                            </a>
                        </div>
                    </div>
    
                    <div class="footer-copyright">
                        <p>© 2025 AISEC. Все права защищены?</p>
                    </div>
                </div>
            </footer>
        </>
    );
};

export default Main;