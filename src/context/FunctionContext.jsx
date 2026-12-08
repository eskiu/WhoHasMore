import React, { createContext, useState } from 'react'
import { useEffect } from 'react'
import countries from '../data/countries.json'

export const context = createContext()
const { Provider } = context

function FunctionContext({ children }) {

    const [country, setCountry] = useState([])

    const callAPI = (region = 'region', name = 'americas') => {
        setCountry(region === 'region'
            ? countries.filter(c => c.region.toLowerCase() === name.toLowerCase())
            : countries)
    }
    useEffect(() => callAPI(), [])


    const contextValue = {
        country,
        callAPI
    }

    return (
        <Provider value={contextValue}>
            {children}
        </Provider>
    )
}

export default FunctionContext