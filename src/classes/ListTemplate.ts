
/* 
1. register a list container (ul) in the constructor
2. create a render method to render a new 'li' to the container
-- accepepts arguments: invoice or payment, a heading and a position (start or end)
-- create the html template for the 'li' and insert it into the container( li, h4, p)
--add the 'li'template to the start /end of the list
3. the render method should take arguments for the invoice or payment, the heading 
and the position (start or end)
*/
import { HasFormatter } from "../interfaces/HasFormatter.js";

export class ListTemplate {
  constructor(private container: HTMLUListElement){}

  render(item: HasFormatter, heading: string, pos: 'start' | 'end'){
    const li = document.createElement('li');
  
    const h4 = document.createElement('h4');
    h4.innerText = heading;
    li.append(h4);

    const p = document.createElement('p');
    p.innerText = item.format(); 
    li.append(p);

    if(pos === 'start'){
      this.container.prepend(li);
    } else {
      this.container.append(li);
    }
  }
}