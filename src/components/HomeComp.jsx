import SwipeSentence from './SwipeSentence';
import InnerCompo from '../Hcomponents/InnerCompo'; // Import the functions component here

function HomeComp() {
    return (
        <div className="homemain">
            <SwipeSentence />
            <InnerCompo />
        </div>
    );
}

export default HomeComp;