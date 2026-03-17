import * as dotenv from 'dotenv';
 
dotenv.config();
 
export const DemoWebshopTricentisUsers = {
  valid: {
    username: process.env.DEMOWEBSHOP_TRICENTIS_EMAIL || 'mjomba@example.com',
    password: process.env.DEMOWEBSHOP_TRICENTIS_PASSWORD || 'mjomba'
  },
  
  invalid_email: {
    username: process.env.DEMOWEBSHOP_TRICENTIS_INVALID_EMAIL || 'invalid_email@example.com',
    password: process.env.DEMOWEBSHOP_TRICENTIS_PASSWORD || 'mjomba'
  },

  invalid_password: {
    username: process.env.DEMOWEBSHOP_TRICENTIS_EMAIL || 'mjomba@example.com',
    password: process.env.DEMOWEBSHOP_TRICENTIS_INVALID_PASSWORD || 'invalid_password'
  }
}; 

export const TestURLs = {
  webshopTricentis: process.env.BASE_URL || 'https://demowebshop.tricentis.com/',
  playwright: process.env.PLAYWRIGHT_BASE_URL || 'https://playwright.dev/',
  theInternet: 'https://the-internet.herokuapp.com'
};