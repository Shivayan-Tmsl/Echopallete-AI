import FileSaver from 'file-saver'
import {surpriseMePrompts} from '../constants';

export function getRandomPrompt(prompt){
    const randomIndex = Math.floor(Math.random()*surpriseMePrompts.length);
    const randomPrompt = surpriseMePrompts[randomIndex];
    if(randomPrompt === prompt) return getRandomPrompt(prompt)

    return randomPrompt; 
}

export async function downloadImage(_id, photo) {
  const imageData = photo.startsWith("data:") ? photo : `data:image/png;base64,${photo}`;
  FileSaver.saveAs(imageData, `download-${_id}.png`);
}
