class AppController {

  static getHomepage(request, response) {
    response.statue(200).send('Hello Holberton School!');
  }
}

export default AppController;
