<script>
import Card from 'primevue/card';
import Carousel from 'primevue/carousel';
import Button from 'primevue/button';

export default {

    name: "BoatComponent",
    data() {
        return{}
    },
    components: {
        Card,
        Carousel,
        Button
    }
}

</script>

<template>
<div class="card" style="width: 18rem;">
    <!-- 
  <img src="../images/test.jpg" class="card-img-top" alt="...">  
    -->

<div id="carouselExampleIndicators" class="carousel slide" data-bs-ride="carousel">
  <div class="carousel-indicators">
    <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to="0" class="active" aria-current="true" aria-label="Slide 1"></button>
    <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to="1" aria-label="Slide 2"></button>
    <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to="2" aria-label="Slide 3"></button>
  </div>
  <div class="carousel-inner">
    <div class="carousel-item active">
      <img src="../images/test.jpg" class="d-block w-100" alt="...">
    </div>
    <div class="carousel-item">
      <img src="../images/test.jpg" class="d-block w-100" alt="...">
    </div>
    <div class="carousel-item">
      <img src="../images/test.jpg" class="d-block w-100" alt="...">
    </div>
  </div>
  <button class="carousel-control-prev" type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide="prev">
    <span class="carousel-control-prev-icon" aria-hidden="true"></span>
    <span class="visually-hidden">Previous</span>
  </button>
  <button class="carousel-control-next" type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide="next">
    <span class="carousel-control-next-icon" aria-hidden="true"></span>
    <span class="visually-hidden">Next</span>
  </button>
</div>
  <div class="card-body">
    <h5 class="card-title">Split, Croatia</h5>
    <h7 class="card-subtitle">Antilla 27 (2021)</h7>
    <div class="boatInfo">12 people ⋅ 3 cabins ⋅ 6 berths ⋅ 2 bathrooms ⋅ 480hp ⋅ 12m</div>

    <!-- <p class="card-text">Some quick example text to build on the card title and make up the bulk of the card's content.</p> -->
    <Button label="See more" class="seeBoat"></Button>
    
  </div>
  <div class="priceSection">
    <div class="priceField">
      <span class="priceLabel">From </span>
      <span class="priceValue">1,100$</span>
      <span class="dayLabel"> / day</span>
    </div>
  </div>
</div>
</template>

<style scoped>

.card {
  border-radius: 30px;
  border: 1px solid #34d3998a;
  overflow: hidden;
  
}

.boatInfo {
  margin: 10px 0;
  
}

.seeBoat {
  display: flex;
  margin: 0 auto ;
  background-color: #34d399;
  cursor: pointer;
  border: 1px solid #34d399;
  color:white;
}

.priceSection {
  width: 100%;
  height: 50px;
  background-color: rgba(211, 211, 211, 0.509);
  display: flex;
  justify-content: end;
}

.priceField {
  display: flex;
  gap: 5px;
  align-self: center;
  margin-right: 20px;
}

.priceLabel {
  font-size: 14px;
  align-self: center;
}

.priceValue {
  font-weight: 500;
  font-size: 18px;
}

.dayLabel {
  font-size: 14px;
  align-self: center;
}

</style>