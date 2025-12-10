import React from 'react'
import Section1 from './components/Section1/Section1'

const App = () => {

  const users = [
    {
      no: "1",
      img: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=688&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      text: "Prime customers, that have access to bank credit and are staisfied with the current product",
      btn: "Satisfied",
      color: "blue"
    },

    {
      no: "2",
      img: "https://images.unsplash.com/photo-1541560052-5e137f229371?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      text: "Prime customers that have access to bank credit and are not satisfied with the current service",
      btn: "Underserved",
      color: "green"
    },
    {
      no: "3",
      img: "https://images.unsplash.com/photo-1600275669283-4bf2bb8a990c?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      text: "Customer from near-prime and sub prime segments with no access to bank credit",
      btn: "Underserved",
      color: "pink"
    },
    {
      no: "4",
      img: "https://plus.unsplash.com/premium_photo-1661757403301-ae68e1f1b827?q=80&w=735&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      text: "Prime customers that have access to bank credit and are not satisfied with the current service",
      btn: "Underbanked",
      color: "blue"
    }
  ];

  return (
    <div>
      <Section1 users = {users} />
    </div>
  )
}

export default App