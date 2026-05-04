// Toast component
// Shows a notification message at the bottom of the screen
function Toast(props) {
  var message = props.message;
  var show = props.show;
  return (
    <div className={show ? 'toast show' : 'toast'}>
      {message}
    </div>
  );
}

export default Toast;
