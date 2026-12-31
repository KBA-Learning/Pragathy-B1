import Logos from '../components/Logos'
import Demo from '../components/Demo'
import IncrementButton from '../components/IncrementButton'

function HomePage(){
    return (
        <div className="p-8">
            <h1 className="text-3xl font-bold text-purple-700">My first React App</h1>
            <Logos />
            <Demo />
            <IncrementButton startNumber={1} incrementNumber={100} />
            <IncrementButton startNumber={100} incrementNumber={10} />
            <IncrementButton startNumber={10} />
            
        </div>
    )
}

export default HomePage