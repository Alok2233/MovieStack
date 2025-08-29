import axios from "axios";

const instance = axios.create({
  baseURL:"https://api.themoviedb.org/3/",
  headers: {
    accept: 'application/json',
    Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJlZDI4NTI1Yzk2YmI1MGFlMmI0YzdmNDkwMjllODE1MyIsIm5iZiI6MTc1MTY1NTAyMy44NjMwMDAyLCJzdWIiOiI2ODY4MjI2ZjgyNzM3NzE4ZDg1MWQyZTQiLCJzY29wZXMiOlsiYXBpX3JlYWQiXSwidmVyc2lvbiI6MX0.6JDRuSNUwUVc5MDYP_uOJ6Lx7NyQnTZnil83pjLzwdQ'
  }
})

export default instance;