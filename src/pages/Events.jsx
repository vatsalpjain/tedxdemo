import PrismStage from '../components/PrismStage';
import MicCordTimeline from '../components/MicTimeline';

const Events = () => {
    return (
        <div className="w-full">
            <div className="h-[calc(100vh-80px)]">
                <PrismStage />
            </div>
            <MicCordTimeline />
        </div>
    );
};

export default Events;
