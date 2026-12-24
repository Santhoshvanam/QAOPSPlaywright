// @ts-check
import { defineConfig, devices } from '@playwright/test';
import { permission } from 'node:process';


const config = ({
  testDir: './tests',
  retries:1,
  workers: 3,
   timeout: 50 *1000,
   expect: {

    timeout: 60*1000,
   },

   reporter: 'html',

  projects:[
    {
    name :  'safari',
    use: 
    {
      browserName: 'webkit',
      headless: false,
      screenshot: 'on',
      trace: 'on',
      //...devices['iPhone 11'],
    }
  },

  {
    name : 'chrome',
    use: 
    {
      browserName: 'chromium',
      headless: false,
      screenshot: 'on',
      video:'retain-on-failure',
      //ignoreHttpsErrors:true,
      //permission:['geolocation'],
      trace: 'on',
      //...devices['Galaxy Note II'],
      //viewport: { width: 720, height: 720 }
    }
  }
  ]  
});

module.exports=config;

