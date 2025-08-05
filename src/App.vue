<script setup>
import HelloWorld from './components/HelloWorld.vue'
import TheWelcome from './components/TheWelcome.vue'
import SearchBar from './components/SearchBar.vue'
import LeftSideBar from './components/LeftSideBar.vue'
import BoatComponent from './components/BoatComponent.vue'
import Home from './components/Home.vue'
import Login from './components/Login.vue'
import Button from 'primevue/button'
</script>

<template>
  <div class="topMenu">
    <router-link to="/"><div class="logo">shadowCodeFun</div></router-link>
    <div class="loginDiv">
        <router-link :to="`/login`"><Button label="Login" id="loginButton" class="loginButton" /></router-link>
        <router-link to="/register"><Button label="Register" id="registerButton" class="loginButton" /></router-link>
        
    </div>
      
</div>
<RouterView></RouterView>

</template>

<style scoped>
header {
  line-height: 1.5;
}

:deep(a){
  text-decoration: none;
}

.topMenu{
    display: flex;
    justify-content: space-between;
    box-shadow: 6px 1px 10px 1px rgb(77, 81, 84);
    width: 100vw;
    height:auto;
    background-color: white;
    z-index: 20000;
   }

   .loginButton{
    margin: 5px 10px;
   }

   #registerButton{
    margin-right: 40px;
   }

   .logo{
    align-self: center;
    margin: 10px;
    font-weight: 900;
    font-size: 20px;
    color: rgb(12, 172, 200);
    cursor: pointer;
   }

   .loginDiv > a {
    background-color: transparent;
   }

@media (min-width: 1024px) {
  header {
    display: flex;
    place-items: center;
    padding-right: calc(var(--section-gap) / 2);
  }



  header .wrapper {
    display: flex;
    place-items: flex-start;
    flex-wrap: wrap;
  }
}
</style>
