// load express
const express = require('express');
// load handlebars
const exphbs = require('express-handlebars');

// instantiate express
const app = express();

// configure express to use handlebars as templating engine
app.engine(
  'hbs',
  exphbs.engine({
    extname: '.hbs',
    // use this layout by default - if you have different layout
    // for say home page - you can toggle this in your code
    defaultLayout: 'default',
    // set location of layouts
    layoutsDir: 'views/layouts',
    // set location of partials - header, footer, etc
    partialsDir: 'views/partials',
  })
);
// set the view engine to handlesbards
app.set('view engine', 'hbs');
// where to find all of the view
app.set('views',  'views');


// where to find static files - css, images, js
// this needs to be uncommented so that the css file can be found and used in the layout.hbs file
app.use(express.static('public'));

// home page or home route
app.get('/', (req, res) => {

  // set active for navigation
  state={home:true}
  // set specifics for <head>
  head={title: "Home - Week 1"}
  // pass object to to render in "index"
  res.render('index', {state, head});
  // send this to terminal where node app is running
  console.log('home')

});

// contact route
app.get('/contact', (req, res) => {
    state={contact : true}
    head={title:"Contact - Week 1"}
    res.render('contact', { state, head});
    console.log('contact')
  });

  // blueprint route
app.get('/blueprint', (req, res) => {
    state={blueprint : true}
    head={title:"Blueprint - Week 1"}
    res.render('blueprint', { state, head});
    console.log('blueprint')
  });

    // toolkit route
app.get('/toolkit', (req, res) => {
    state={toolkit : true}
    head={title:"Toolkit - Week 1"}
    res.render('toolkit', { state, head});
    console.log('toolkit')
  });

      // club form
app.get('/club', (req, res) => {
    state={club : true}
    console.table(req.query);
    //console.log(json.stringify(req.query));
    head={title:"form values"} ;
    res.render('club', { state, head, data: req.query });
    console.log('club')
  });

  //Bootstraps
  app.get('/bootstrap', (req, res) => {
    state={ bootsrap: true}
    console.table(req.query);
    //console.log(json.stringify(req.query));
    head={title:"form values"} ;
    res.render('bootstrap', { state, head, data: req.query });
    console.log('bootstrap')
  });




    // values submitted
app.get('/valuessubmitted', (req, res) => {
    state={valuessubmited : true}
    console.table(req.query);
    //console.log(json.stringify(req.query));
    head={title:"form values"} ;
    res.render('valuessubmitted', { state, head, data: req.query });
    console.log('valuessubmitted')
  });




  // responsive example route
  app.get('/responsiveexample', (req, res) => {
    state={responsiveexample : true}
    head={title:"Responsive Example - Week 1"}
    res.render('responsiveexample', { state, head});
    console.log('responsiveexample')
  });
  

// Start the server
app.listen(3000, () => {
  console.log('Server is running on port 3000');
});