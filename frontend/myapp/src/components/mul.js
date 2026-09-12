import React from 'react';
import styles from './styles.css';
var styleing={
  color: 'blue'
}

function Fun1() {
  return (
    <div style={styleing}>
      We are using internal style css
      This is you first functional component
    </div>
  );
}
function Fun2() {
    return (
      <div style={{color:'red'}}>
        We are using inline style css
        This is you second functional component
      </div>
    );
  }
  function Fun3() {
    return (
      <div id="funcs">
        We are using external style css
        This is you third functional component
      </div>
    );
  }
  
export {Fun1,Fun2,Fun3};