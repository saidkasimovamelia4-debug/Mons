// Пробные заявки хранятся локально, без сервера.
const requestsKey = "mons-demo-requests";
function getRequests(){
  const data=localStorage.getItem(requestsKey);
  return data ? JSON.parse(data) : [];
}
function saveRequests(requests){
  localStorage.setItem(requestsKey,JSON.stringify(requests));
}
