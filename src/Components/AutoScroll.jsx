import { useEffect, useRef, useState } from 'react'
import { nameArr } from '../Data/names'

const AutoScroll = () => {
    const [names, setNames] = useState(nameArr)
    const [input, setInput] = useState('')
    const [autoScroll, setAutoScroll] = useState(true)

    const parentRef = useRef(null)
    const bottomRef = useRef(null)
    const focusRef = useRef(null)

    const addNewName = () => {
        setNames(prev => [...prev, input])
        setInput('')
        focusRef.current.focus()
    }

    useEffect(() => {
        focusRef.current.focus()
        const observer = new IntersectionObserver(([entry]) => {
            setAutoScroll(entry.isIntersecting)
        }, {
            root: parentRef.current,
            threshold: 0,
            rootMargin: '10px'
        })

        if (bottomRef.current) {
            observer.observe(bottomRef.current)
        }

        return () => {
            observer.disconnect();
        }
    }, [])

    useEffect(() => {
        if (bottomRef.current && autoScroll) {
            bottomRef.current.scrollIntoView({ behaviour: 'smooth' })
        }
    }, [names, autoScroll])

    return (
        <>
            <div style={{ height: '50vh', overflow: 'auto' }} ref={parentRef}>
                {names.map((name) => <p key={name}>{name}</p>)}
                <div className="" ref={bottomRef}></div>
            </div>
            <div className="">
                <input type="text" ref={focusRef} value={input} onChange={(e) => setInput(e.target.value)} />
                <button type="submit" onClick={() => { addNewName() }}>Add</button>
            </div>
        </>
    )
}

export default AutoScroll