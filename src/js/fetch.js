
export function useFetch(url, method, bodyObject) {

  return fetch(url, {
    method: method,
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(bodyObject)
  })
    .then((res) => res.json())
    .then((json) => {return json})
    .catch((err) => {return err})
   
}