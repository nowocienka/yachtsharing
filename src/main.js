import './assets/main.css'


import { createApp } from 'vue'
import router from './router';
import PrimeVue from 'primevue/config';
import { definePreset } from '@primevue/themes';
import Aura from '@primevue/themes/aura';
import Lara from '@primevue/themes/lara';
import Nora from '@primevue/themes/nora';

const MyPreset = definePreset(Aura, {
    components: {
        datepicker: {
            colorScheme: {
                light: {
                    root: {
                        background: '{surface.700}',
                        color: '{surface.700}'
                    },
                    subtitle: {
                        color: '{surface.500}'
                    }
                },
                dark: {
                    root: {
                        background: '{surface.900}',
                        color: '{surface.700}'
                    },
                    subtitle: {
                        color: '{surface.400}'
                    }
                }
            }            
        }
    }
})


import Dialog from "primevue/dialog";



import App from './App.vue'


import 'bootstrap/dist/css/bootstrap.css'
import bootstrap from 'bootstrap/dist/js/bootstrap.bundle.js'
import DatePicker from 'primevue/datepicker';



createApp(App).use(router).use(bootstrap).use(PrimeVue, {
    theme: {
        preset: MyPreset
    }
}).component("Dialog", Dialog).mount('#app')

