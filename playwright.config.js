// @ts-check
import { defineConfig, devices } from '@playwright/test';


const config = ({
  testDir: './tests',
  testMatch: '**/*.spec.js',
   timeout: 50 *1000,
   expect: {

    timeout: 60*1000,
   },

   reporter: 'html',
  /* Configure projects for major browsers */
  use: 
    {
      browserName: 'chromium',
      headless: false,
      screenshot: 'on',
      trace: 'only-on-failure'
     // use: { ...devices['Desktop Chrome'] },
    },

  
});

module.exports=config

