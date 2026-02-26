import { useEffect, useRef, useState } from 'react'
import { nameArr } from '../Data/names'

const InfiniteScroll = () => {
    const [names, setNames] = useState(nameArr)
    const bottomRef = useRef(null)
    const counter = useRef(0)

    useEffect(() => {
        const observer = new IntersectionObserver(([entry]) => {
            if (entry.isIntersecting) {
                counter.current++
                setTimeout(() => {
                    setNames(prev => [...prev, ...nameArr.map(v => `${v}${counter.current}`)])
                }, 500)
            }
        }, {
            threshold: 1
        })

        if (bottomRef.current) {
            observer.observe(bottomRef.current)
        }

        return () => observer.disconnect()
    }, [])
    return (
        <div style={{ height: '50vh', overflow: 'auto' }}>
            {names.map((name) => <p key={name}>{name}</p>)}
            <div className="" ref={bottomRef}>
                Loading...
            </div>
        </div>
    )
}

export default InfiniteScroll